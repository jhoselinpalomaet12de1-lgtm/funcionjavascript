        var x = 10;

        console.log(x);
           
        mostras();

        mostrarParametro("jhoselin");

        x= multipoDeDiez(x);

        console.log(x);


        //funcion sin parametros 
        // y sin valor de salida 
        function mostras(){

            console.log("hola");
        }

        // funcion con parametros 
        //y sin valor de salidas 

        function mostrarParametro (parametroentrada){
        console.log(parametroentrada);
        }

    // funcion con parametros
    // y con valor de salida 
    function multipoDeDiez(pEntrada){
        return pEntrada * 10;
    }

