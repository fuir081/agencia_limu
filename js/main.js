$(document).ready(function () {

    function modalMenu() {
        return 0;
    }

    /*** Loading */
    $(window).on('load', function () {
        $('.loading').fadeOut(800); // 500ms = medio segundo
    });


    //***Efecto boton menu hamburguesa*** */
    var hamburguesa = $(".hamburguesa");
    var linea1 = $("#linea1");
    var linea2 = $("#linea2");
    var linea3 = $("#linea3");

    hamburguesa.click(function () {
        linea1.toggleClass("rotar1");
        linea2.toggleClass("desaparecer");
        linea3.toggleClass("rotar2");

        $(".m-menu").toggleClass("em-menu");

    });

    $(".b-planes").on("click", function () {
        $(".m-planes").addClass("show");
        console.log("clickeado");
    });

    $(".btnCerrarPlanes").on("click", function () {
        $(".m-planes").removeClass("show");
    });


});