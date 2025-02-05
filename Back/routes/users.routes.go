package routes

import (
	"encoding/json"
	"net/http"

	"github.com/calliou24/link-sharing-app/db"
	"github.com/calliou24/link-sharing-app/models"
	"github.com/gorilla/mux"
)

func GetAllUsers(w http.ResponseWriter, r *http.Request) {
	var users []models.User
	db.DB.Find(&users)

	// w.Header().Set("Content-Type", "application/json")
	//writes = return
	//writes into request response the Encoded information
	//that result from getting an array of users ([]models.User)
	//from the Data Base
	json.NewEncoder(w).Encode(&users)
}

func GetUser(w http.ResponseWriter, r *http.Request) {
	var user models.User
	var user_links []models.Link

	params := mux.Vars(r)
	user_id := params["id"]

	db.DB.First(&user, user_id)
	db.DB.Find(&user_links).Where("user_id = ?", user_id)

	user.Links = user_links

	w.Header().Set("Content-Type", "application/json")

	if user.ID == 0 {
		w.WriteHeader(http.StatusOK)

		models.HandleSendGenericResponse("User not found", false, w)
		return
	}

	json.NewEncoder(w).Encode(&user)
}

func UpdateUserGeneralInformation(w http.ResponseWriter, r *http.Request) {
	var user models.User
	params := mux.Vars(r)
	user_id := params["id"]

	db.DB.First(&user, user_id)

	w.Header().Set("Content-Type", "application/json")

	if user.ID == 0 {
		models.HandleSendGenericResponse("User not found", false, w)
		return
	}

	var request_body models.User
	json.NewDecoder(r.Body).Decode(&request_body)

	if len(request_body.Email) > 0 {
		user.Email = request_body.Email
	}

	if len(request_body.FirstName) > 0 {
		user.FirstName = request_body.FirstName
	}

	if len(request_body.LastName) > 0 {
		user.LastName = request_body.LastName
	}

	if len(request_body.SecondName) > 0 {
		user.SecondName = request_body.SecondName
	}

	if len(request_body.ProfilePicture) > 0 {
		user.ProfilePicture = request_body.ProfilePicture
	}

	updated_user := db.DB.Model(&user).Where("id = ?", user_id).Updates(&user)

	// updated_user := db.DB.Model(&user).Where("id = ?", user_id).Update("email", "oretaga@gmail.com")
	if updated_user.Error != nil {
		models.HandleSendGenericResponse("Error updating user", false, w)
		return
	}

	json.NewEncoder(w).Encode(&user)
}

func UpdateUserLinks(w http.ResponseWriter, r *http.Request) {
	var user models.User
	params := mux.Vars(r)
	user_id := params["id"]

	db.DB.First(&user, user_id)
	w.Header().Set("Content-Type", "application/json")

	if user.ID == 0 {
		models.HandleSendGenericResponse("Usernot found", false, w)
		return
	}

	var user_links []models.Link
	json.NewDecoder(r.Body).Decode(&user_links)

	if len(user_links) == 0 {
		models.HandleSendGenericResponse("No links to update", false, w)
		return
	}

	for _, link := range user_links {
		if len(link.Url) == 0 {
			models.HandleSendGenericResponse("Links must have a url", false, w)
			return
		}

		if len(link.Title) == 0 {
			models.HandleSendGenericResponse("Links must have a title", false, w)
			return
		}

		if link.Type.IsValidSocialMediaType() != nil {
			models.HandleSendGenericResponse("Links must have a valid type", false, w)
			return
		}
	}

	db.DB.Model(&user).Association("Links").Replace(&user_links)

	json.NewEncoder(w).Encode(&user)
}

func CreateUser(w http.ResponseWriter, r *http.Request) {
	var user models.User
	json.NewDecoder(r.Body).Decode(&user)

	created_user := db.DB.Create(&user)
	err := created_user.Error

	w.Header().Set("Content-Type", "application/json")
	println(err)
	if err != nil {
		models.HandleSendGenericResponse("Error creating a user", false, w)
		return
	}

	json.NewEncoder(w).Encode(&user)
}

func DeleteUser(w http.ResponseWriter, r *http.Request) {
	var user models.User
	params := mux.Vars(r)
	user_id := params["id"]
	db.DB.First(&user, user_id)

	w.Header().Set("Content-Type", "application/json")
	if user.ID == 0 {
		models.HandleSendGenericResponse("User not found", false, w)
		return
	}

	// Delete associated links
	delete_user_links := db.DB.Unscoped().Where("user_id = ?", user_id).Delete(&models.Link{})

	if delete_user_links.Error != nil {
		models.HandleSendGenericResponse("Error deleting user", false, w)
		return

	}

	deleted_user := db.DB.Unscoped().Delete(&user)
	if deleted_user.Error != nil {
		models.HandleSendGenericResponse("Error deleting user", false, w)
		return
	}
	models.HandleSendGenericResponse("Deleted user successfully", true, w)
}
