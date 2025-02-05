package routes

import "net/http"

//writer - the things i wanna return
//read = to read the parameters from the request

// In Go, * means:

// Accessing the actual memory location (pointer)
// Allows modifying the original object
// Prevents copying large objects
// Enables passing references
func RootRouteHandler(writer http.ResponseWriter, request *http.Request) {
	server_response := []byte("Res")

	writer.Write(server_response)
}
