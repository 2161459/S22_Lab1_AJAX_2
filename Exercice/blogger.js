let apikey = "AIzaSyByJiL407voPRmQyNAYZKWxBC5FuIlBIdQ";
let blogId = "8698899267502010836";
let MAUVAISblogId = "PAS_BON";
let html = "";

$.support.cors = true;
$(document).ready(function() {
    let url = "https://www.googleapis.com/blogger/v3/blogs/" + blogId + "/posts?key=" + apikey;
    let success = function(data) {
        $.each(data.items, function(index, value) {
            let publishedDate = new Date(value.published);
            
            html += '<h3><a href="' + value.url + '">' 
                    + value.title 
                    + '</a></h3>'
                    + value.kind
                    + '<br>Publié par <a href="' 
                    + value.author.url + '">' 
                    + value.author.displayName 
                    + '</a>'
                    + '<br>Date de publication: ' 
                    + publishedDate.toLocaleDateString()
                    + '<br>Réponses: ' + value.replies.totalItems;
                    /*Ajoutez les items supplémentaires ici*/
                    ;
        });
        
        $("#posts").html(html);
    };
    
    //Envoie une requête HTTP GET
    //Adresse où récupérer les données
    //Fonction exécutée si la requête réussit
    $.get(url, null, success).fail(function(error) {
    //Affiche le message d'erreur dans la console du navigateur.
    console.log(error.responseText);
    alert(error.responseText);
});

});


