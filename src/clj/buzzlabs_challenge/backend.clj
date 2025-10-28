(ns buzzlabs-challenge.backend

  "Backend service namespace for Buzzlabs Challenge.
     
   Provides HTTP API routes for counter operations (`get`, `increment`, `reset`),
   interacts with a Datomic database via a separated file, for modularity,
   configures middleware for JSON, file serving, and CORS support,
   and runs the Jetty web server."
  
  (:require [ring.adapter.jetty :refer [run-jetty]]
            [ring.middleware.cors :refer [wrap-cors]]
            [ring.middleware.file :refer [wrap-file]]
            [compojure.core :refer [defroutes GET POST OPTIONS]]
            [compojure.route :as route]
            [ring.middleware.defaults :refer [wrap-defaults site-defaults]]
            [ring.middleware.json :refer [wrap-json-body wrap-json-response]] 
            [datomic.api :as d]
            [buzzlabs-challenge.db.database :as db] ;; External file that explicitly deals with the DB.
            ))

;; Atoms to hold counters 'a' and 'b' states.
(defonce counter-a (atom 0))
(defonce counter-b (atom 0))

;; Atom to hold reference to Datomic's connection.
(def conn (atom nil))

;; CORS headers to allow frontend access from specific origins.
(def backend-cors-headers {"Access-Control-Allow-Origin" "http://localhost:8280"
                           "Access-Control-Allow-Methods" "GET, POST, OPTIONS, ANY"
                           "Access-Control-Allow-Credentials" "true"
                           "Access-Control-Allow-Headers" "access-control-allow-credentials, access-control-allow-origin,content-type"})

(defn get-counter
  
  "Returns the atom holding the counter state based on `counter-id`.
  `counter-id` should be a string, typically \"a\" or \"b\".
  Returns the corresponding counter atom, defaults to counter-a if unknown."

  [counter-id]
  (case counter-id
    "b" counter-b
    counter-a))

(defroutes app-routes
  
  "HTTP routes for the backend API:
    - OPTIONS *: handles CORS preflight with appropriate headers;
    - GET /api/counter: returns the current count of a specified counter;
    - POST /api/increment: invokes the [[db/increment-var]] method for the specified counter and updates count;
    - POST /api/reset: invokes the arity-2 [[db/reset-var]] method for the specified counter and updates count;
    - fallback: 404 Not Found response"
  
  (OPTIONS "*" []
    {:status 200
     :headers backend-cors-headers})

  (GET "/api/counter" {params :params}
    (let [counter (get-counter (get params :counter))]
      {:status 200
       :headers backend-cors-headers
       :body {:count @counter}}))

  (POST "/api/increment" {params :params}
    
    "Increments the specified counter by invoking [[db/increment-var]] with the current
      Datomic connection and the counter id (`id`). The database value is updated,
      and the in-memory atom state is reset to the new counter value.
    
      Side effects:
      - Updates the counter value persistently in Datomic database;
      - Synchronizes the local atom with the updated database value.
    
      Parameters:
      - `params`: HTTP request parameters map, expecting `:counter` field as counter identifier (string).
    
      Returns:
      HTTP response map with status 201, combined JSON and CORS headers, and body containing the new count value."
    
    (let [id (get params :counter)
          counter (get-counter id)
          new-val (db/increment-var @conn id)]
      (reset! counter new-val)
      {:status 201
       :headers (merge {"Content-Type" "application/json"} backend-cors-headers)
       :body {:count @counter}}))

  (POST "/api/reset" {params :params}
    
    "Resets the specified counter to a new value by invoking the 2-arity [[db/reset-var]].
    
      The arity-2 signature is `(reset-var conn var-id new-val)`, where `new-val` here defaults
      to 0 in this route. This updates the persistent counter value in the Datomic database,
      and synchronizes the corresponding in-memory counter atom with the new value.
    
      Side Effects:
      - Transacts a database update to set the counter's value to `new-val`;
      - Resets the local atom representing the counter state to `new-val`.
    
      Parameters:
      - `params`: The HTTP request parameters, expects `:counter` specifying the counter id (string);
      - Internally defaults reset value (`new-val`) to 0 in this route.
    
      Returns:
      HTTP response map with status 201, combined JSON and CORS headers,
      and body containing the updated count."
    
    (let [id (get params :counter)
          counter (get-counter id)
          new-val (db/reset-var @conn id)] ;; Calls 2-arity defaulting new-val to 0.
      (reset! counter new-val)
      {:status 201
       :headers (merge {"Content-Type" "application/json"} backend-cors-headers)
       :body {:count @counter}}))

  (route/not-found "Not Found"))

(def app-with-cors
  "Wraps `app-routes` with JSON middleware, site defaults without anti-forgery,
  and permissive CORS settings accepting requests from any origin."
  (-> app-routes
      (wrap-json-body {:keywords? true})
      wrap-json-response
      (wrap-defaults (-> site-defaults
                         (assoc-in [:security :anti-forgery] false)))
      (wrap-cors
       :access-control-allow-origin #".*"
       :access-control-allow-methods [:get :post :options :any]
       :access-control-allow-headers ["Content-Type"])))

(def app-with-files 
  "Wraps `app-with-cors` to serve static files from the 'resources/public' directory."
  (-> app-with-cors
      (wrap-file "resources/public")))

(defn -main 
  "Main entry point initializing connection to the database, setting initial counter
  states and running Jetty server hosting the backend app.
  Accepts varargs `& args`, currently unused.
  Listens on all interfaces at port 3000."
  [& args]
  (reset! conn (db/create-db))
  @(d/transact @conn [{:db/id (d/tempid :db.part/user) :var/id "a" :var/value 0}
                      {:db/id (d/tempid :db.part/user) :var/id "b" :var/value 0}])
  (run-jetty app-with-files {:host "0.0.0.0" :port 3000 :join? false})
  (println "Server up and running."))