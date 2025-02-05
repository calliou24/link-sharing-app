package models

import "gorm.io/gorm"

type User struct {
	//This gonna read the struct and convert it into a table
	gorm.Model

	FirstName      string `gorm:"not null" json:"firstName"`
	SecondName     string `json:"secondName"`
	LastName       string `gorm:"not null" json:"lastName"`
	ProfilePicture string `json:"profilePicture"`
	Email          string `gorm:"not null;uniqueIndex" json:"email"`
	Links          []Link `json:"links"`
}
