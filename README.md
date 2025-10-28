# Counter challenge

Leiningen project for a web app developed entirely with a Clojure-based stack:
 - Frontend written in ClojureScript with (external) CSS component;
 - Backend written in Clojure;
 - Database using Datomic's free version.

 The requirements for the UI are as follows: 
 - A total of five components;
 - Two counters ("Counter A" and "Counter B"), each holding an independent integer value;
 - One switch to toggle internally between each variable;
 - One "Increment" button, that sends a request to an increment operation on the backend updating the variable pointed by the toggle;
 - One "Reset" button with similar behavior, but the resulting operation has to replace the variable's content with 0.

The requirements for the backend are as follows:
- On starting, create and establish a connection with a Datomic database;
- Perform the usual housekeeping regarding the database:
    - Start the database;
    - Set up the connection with the database;
    - Establish the database's schema;
    - Perform the first assertion to make sure that the database has the required entities.
- On receiving an increment request, identify which variable it has to increment and push the new value to the database (please refer to the [Increment operation details](#increment-operation-details) subsection for details);
- On receiving a reset request, identify which variable it has to reset and push the new value to the database (please refer to the [Reset operation details](#reset-operation-details) subsection for details);
- The backend is the only component allowed to change the value of any variable.

Database requirements:
- It has to be developed in Datomic;
- Its only purpose is to store and acknowledge changes in the variables' values.

### Increment operation details:

As the challenge requires that only the backend performs the increment operation and pushes the result to the backend, it creates an issue with race conditions and concurrent access to the database, as one client may retrieve the value from the database and update it internally, while another client does the same. This may result in an erroneous value stored in the database—issue known as "last write wins".

To mitigate this problem in the backend, the proposed solution leverages Datomic's optimistic concurrency model for CAS (Compare And Swap) operations which serializes all write transactions. As such, when the backend has to perform an increment operation, it retrieves the last known value for that variable, increments it and checks if the value stored is the same as expected (correctly updated). If so, the function ends and returns the new value, if not, it retries this operation for at most 10 times before throwing an exception.

### Reset operation details:

The reset operation is simpler than the increment operation for, in this particular case, we can ignore the issue of "last write wins". This is due to the fact that doesn't matter if the client A or the client B wrote 0 as the value of the variable, as this value will be correct for both at running time when accessing it again.

## Installation

Self-contained Leiningen project with shadow-cljs.

To install Leiningen's dependencies, navigate with a terminal to the project's root folder and run:

    $ lein deps

The shadow-cljs portion of the project requires the 18.2.0 version for both the _react_ and _react-dom_ libraries. One suggestion to get these specific versions is:

    $ npm install react@18.2.0 react-dom@18.2.0

## Usage

In a terminal, get the backend server running by typing:

    $ lein run

which starts the server on `http://localhost:3000/`, and also starts the Datomic server on the (default) 4334 port.

In another terminal, get the frontend running on `http://localhost:8280/` by typing:

    $ npx shadow-cljs watch app

which considers a project-wide installation of shadow-cljs for improved modularity.

## Important files

Frontend file at: `/src/cljs/buzzlabs-challenge/frontend.cljs`.

Backend's starting point file at: `/src/clj/buzzlabs-challenge/backend.clj`.

Backend's code for interacting with the Datomic database at: `/src/clj/buzzlabs-challenge/db/database.clj`.

Datomic's schema definition at: `/src/clj/buzzlabs-challenge/db/schema.clj`.

## License

This program and the accompanying materials are made available under the
terms of the Eclipse Public License 2.0 which is available at
http://www.eclipse.org/legal/epl-2.0.

This Source Code may also be made available under the following Secondary
Licenses when the conditions for such availability set forth in the Eclipse
Public License, v. 2.0 are satisfied: GNU General Public License as published by
the Free Software Foundation, either version 2 of the License, or (at your
option) any later version, with the GNU Classpath Exception which is available
at https://www.gnu.org/software/classpath/license.html.
