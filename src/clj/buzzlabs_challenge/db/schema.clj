(ns buzzlabs-challenge.db.schema
  
  "Defines the Datomic schema for the Buzzlabs Challenge project.
    
    This namespace contains the attribute definitions for the core domain model,
    including variable identifiers and their values. Each attribute is annotated
    with documentation strings that describe the data fields.
    
    Keeping schema separate promotes modularity and enables easier evolution
    of the data model."
  
  (:require [datomic.api :as d]))

(def challenge-schema
  [{:db/id (d/tempid :db.part/db)       ;; Required Datomic's internal ID.
    :db/ident :var/id                   ;; Attribute to identify the variable, "a" or "b" here.
    :db/valueType :db.type/string       ;; Setting the identifier as a string.
    :db/cardinality :db.cardinality/one ;; Each entity is allowed to have only one string id.
    :db/doc "The (unique) ID for the variable."
    :db/unique :db.unique/identity      ;; Establishing the uniqueness for this field,
                                        ;;  so no two entities can have the same :var/id.
    :db.install/_attribute :db.part/db}

   {:db/id (d/tempid :db.part/db)       ;; Required Datomic's internal ID.
    :db/ident :var/value                ;; Value associated with the entity.
    :db/valueType :db.type/long         ;; Value of the Integer type as requested.
    :db/cardinality :db.cardinality/one ;; Each entity can have only one value.
    :db/doc "The value of the variable."
    :db.install/_attribute :db.part/db}])