package db

import (
	"log"

	"gorm.io/driver/postgres"
	"gorm.io/gorm"
)

var data_base_string string = "host=localhost user=aanie password=password dbname=linkDB port=5432"
var DB *gorm.DB

func DBConnection() {
	var error error
	DB, error = gorm.Open(postgres.Open(data_base_string), &gorm.Config{})

	if error != nil {
		log.Fatal(error)
		//to stop execution
		// panic(error)
	} else {
		log.Println("DB Connected Successfully.")
	}

}
