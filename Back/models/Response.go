package models

import (
	"encoding/json"
	"net/http"
)

type GenericResponse struct {
	Success bool   `json:"success"`
	Message string `json:"message,omitempty"`
}

func HandleSendGenericResponse(message string, success bool, w http.ResponseWriter) {
	response := GenericResponse{
		Message: message,
		Success: success,
	}
	jsonResponse, err := json.Marshal(response)

	if err != nil {
		// return []byte("Server internal error.")
		w.Write([]byte("Server internal error."))
	}
	w.Write(jsonResponse)
}
