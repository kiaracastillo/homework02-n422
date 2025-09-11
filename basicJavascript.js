var form = document.getElementById("myForm");

var display = document.getElementById("display");

    form.addEventListener("submit", function(event) {
     event.preventDefault(); 

    var name = document.getElementById("name").value;
     var email = document.getElementById("email").value;
    var message = document.getElementById("message").value;

  display.innerHTML = 

    "<h2>Submitted Data:</h2>" +
"<p><strong>Name:</strong> " + name + "</p>" +
    "<p><strong>Email:</strong> " + email + "</p>" +
   "<p><strong>Message:</strong> " + message + "</p>";
   
   form.reset();

});