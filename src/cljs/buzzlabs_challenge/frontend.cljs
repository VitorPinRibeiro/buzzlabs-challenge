(ns buzzlabs-challenge.frontend
  "Frontend namespace for the Buzzlabs Challenge project using Reagent.
  
    Manages reactive state for two counters and user selection using Reagent ratoms.
    Provides functions to asynchronously fetch, increment, and reset counter values
    from the backend API.
  
    UI components:
    - `toggle-switch`: A switch to select which counter (\"a\" or \"b\") is active;
    - `app`: Main UI component showing counter values, controls for increment and reset.
    
    Initialization:
    - `init` loads current values for both counters and mounts the root component."
  
  (:require [reagent.core :as r]
            ["react-dom/client" :refer [createRoot]]
            [cljs-http.client :as http]
            [cljs.core.async :refer [go <!]]))

;; -- Application state atoms --

;; Holds the current count values keyed by \"a\" and \"b\".
(defonce counters (r/atom {"a" 0 "b" 0}))

;; Tracks which counter is currently selected by the user.
(defonce selected-counter (r/atom "a"))

;; -- Async API interaction functions --

(defn fetch-count-for 
  
  "Fetches the current count for `counter-key` asynchronously from the backend,
    and updates the local counters state atom accordingly."
  
  [counter-key]
  (go
    (let [response (<! (http/get (str "http://localhost:3000/api/counter?counter=" counter-key)
                                 {:headers {"Content-Type" "application/json"
                                            "Access-Control-Allow-Origin" "http://localhost:3000"}}))
          count (get-in response [:body :count] 0)]
      (swap! counters assoc counter-key count))))

(defn increment 
  
  "Sends an increment request for the currently selected counter to the backend,
   awaits the response, and updates the local counters atom."
  
  []
  (go
    (let [response (<! (http/post (str "http://localhost:3000/api/increment?counter=" @selected-counter)
                                  {:headers {"Content-Type" "application/json"
                                             "Access-Control-Allow-Origin" "http://localhost:3000"}
                                   :json-params {:counter @selected-counter}}))
          count (get-in response [:body :count] (get @counters @selected-counter 0))]
      (swap! counters assoc @selected-counter count))))

(defn reset-counter 
  
  "Sends a reset request for the currently selected counter to the backend,
   and updates the local counters atom with the reset value."
  
  []
  (go
    (let [response (<! (http/post (str "http://localhost:3000/api/reset?counter=" @selected-counter)
                                  {:headers {"Content-Type" "application/json"
                                             "Access-Control-Allow-Origin" "http://localhost:3000"}
                                   :json-params {}}))
          count (get-in response [:body :count] 0)]
      (swap! counters assoc @selected-counter count))))

;; -- UI components --

(defn toggle-switch 
  
  "A user toggle switch component that allows selecting counter 'a' or 'b'."
  
  []
  [:div {:style {:text-align "center" :margin "1em 0"}}
   [:label {:style {:display "inline-flex" :align-items "center" :gap "10px" :font-family "sans-serif"}}
    [:span "Counter A"]
    [:label.switch
     [:input {:type "checkbox"
              :checked (= @selected-counter "b")
              :on-change #(reset! selected-counter (if (-> % .-target .-checked) "b" "a"))}]
     [:span.slider]]
    [:span "Counter B"]]])

(defn app 
  
  "Main app UI component displaying counter values and controls."
  
  []
  [:div {:style {:text-align "center" :margin "20px"}}
   [:h1 "Counter A: " (@counters "a")]
   [:h1 "Counter B: " (@counters "b")]
   [toggle-switch]
   [:div {:style {:margin-top "15px"}}
    [:button {:on-click increment} "Increment"]
    [:button {:on-click reset-counter} "Reset"]]])

;; -- Application mounting and initialization --

(defn mount-root 
  
  "Mounts the root Reagent component into the DOM element with id 'app'."

  []
  (let [container (.getElementById js/document "app")
        root (createRoot container)]
    (.render root (r/as-element [(fn [] app)]))))

(defn init 
  
  "Initializes the application by fetching initial counter values and mounting the app."
  
  [] 
  (fetch-count-for "a")
  (fetch-count-for "b")
  (mount-root))