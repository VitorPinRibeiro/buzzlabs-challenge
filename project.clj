(defproject buzzlabs-challenge "0.1.0"
  :description "Minimal initial version web app with Clojure backend and ClojureScript frontend"
  :url "http://example.com/initial-version"
  :license {:name "Eclipse Public License"
            :url "http://www.eclipse.org/legal/epl-v10.html"}

  :dependencies [[org.clojure/clojure "1.11.1"]
                 [ring/ring-core "1.9.6"]
                 [ring/ring-defaults "0.3.4"]
                 [ring/ring-json "0.5.0"]
                 [ring/ring-jetty-adapter "1.9.6"]
                 [ring-cors "0.1.13"]
                 [compojure "1.7.0"]
                 [cheshire "5.11.0"]
                 [thheller/shadow-cljs "3.2.1"]
                 [reagent "1.1.0"]
                 [cljs-http "0.1.46"] 
                 [com.datomic/datomic-free "0.9.5359"]] 

  :source-paths ["src/clj" "src/cljs"]

  :main ^:skip-aot buzzlabs-challenge.backend

  :repl-options {:init-ns buzzlabs-challenge.backend})