(ns buzzlabs-challenge.db.database
  
  "Namespace for managing Datomic database interactions in the Buzzlabs Challenge project.
    
    Provides functions to increment and reset counter variables persisted in the Datomic database,
    and to create and initialize the database connection. The database schema is maintained
    separately in the `buzzlabs-challenge.db.schema` namespace, promoting modularity and separation of concerns."
  
  (:require [datomic.api :as d]
            [buzzlabs-challenge.db.schema :as schema]))

;; Using in-memory local storage.
(def db-uri "datomic:mem://localhost:4334/challenge-db")

(defn increment-var

  "Atomically increments the value of a variable identified by `var-id` in the database
    connected via `conn`. This approach is used to minimize race conditions while still 
    making sure that the increment operation is still done by the backend instead of done 
    (atomically) by the Datomic database.
    
    Retries up to 10 times on transaction conflicts or errors before throwing an exception.
    
    Parameters:
    - `conn`: Datomic connection object;
    - `var-id`: Identifier string of the variable to increment.
    
    Returns:
    - The new incremented value of the variable in the database."

  [conn var-id]
  (loop [attempts 0]
    (when (>= attempts 10)
      (throw (ex-info "Max retries reached for increment" {:var-id var-id})))
    (let [db (d/db conn)
          entity (d/entity db [:var/id var-id])
          current-val (:var/value entity 0)
          eid (:db/id entity)
          tx-result (try
                      @(d/transact conn
                                   [[:db/add eid :var/value (inc current-val)]])
                      (catch Exception e
                        e))]
      (if (instance? clojure.lang.ExceptionInfo tx-result)
        (recur (inc attempts))
        (inc current-val)))))

(defn reset-var
  
  "Resets the value of the variable identified by `var-id` in the database.
    
    Arity:
    - ([conn var-id]): Resets value to 0 by default, developed for consistency with the increase-var method;
    - ([conn var-id new-val]): Resets value to the provided `new-val`.
    
    Parameters:
    - `conn`: Datomic connection object;
    - `var-id`: Identifier string of the variable to reset;
    - `new-val` (optional): The value to reset the variable to (defaults to 0).
    
    Returns:
    - The new value of the variable in the database."
  
  ([conn var-id]
   (reset-var conn var-id 0)) 
  ([conn var-id new-val]
   (let [db (d/db conn)
         entity (d/entity db [:var/id var-id])
         eid (:db/id entity)]
     @(d/transact conn [[:db/add eid :var/value new-val]])
     new-val)))

(defn create-db 
  
  "Creates the Datomic database according to `db-uri`, connects to it, and transacts
    the schema defined in the separate `buzzlabs-challenge.db.schema` namespace.
    
    Returns the live Datomic connection object."
  
  []
  (d/create-database db-uri)
  (let [conn (d/connect db-uri)] 
    @(d/transact conn schema/challenge-schema) 
    
    conn))
