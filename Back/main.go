package main

import (
	"fmt"
	"net/http"

	"github.com/calliou24/link-sharing-app/db"
	"github.com/calliou24/link-sharing-app/models"
	"github.com/calliou24/link-sharing-app/routes"
	"github.com/gorilla/mux"
)

func main() {
	fmt.Println("Initializer backend (:")

	db.DBConnection()

	db.DB.AutoMigrate(models.User{})
	db.DB.AutoMigrate(models.Link{})

	router := mux.NewRouter()

	router.HandleFunc("/", routes.RootRouteHandler)

	//User related Endpoints
	router.HandleFunc("/users", routes.GetAllUsers).Methods("GET")

	router.HandleFunc("/users", routes.CreateUser).Methods("POST")
	router.HandleFunc("/user/{id}", routes.GetUser).Methods("GET")
	router.HandleFunc("/user/{id}", routes.UpdateUserGeneralInformation).Methods("PUT")
	router.HandleFunc("/user/{id}", routes.DeleteUser).Methods("DELETE")

	//user links
	router.HandleFunc("/user/{id}/links", routes.UpdateUserLinks).Methods("PUT")

	//initialize the server in port :8080, with router
	http.ListenAndServe(":8080", router)

}
