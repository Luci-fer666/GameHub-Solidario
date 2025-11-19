


document.addEventListener("DOMContentLoaded", function() {
    document.getElementById("tipo_de_formulario").addEventListener("submit", function(event) {
        event.preventDefault();

        const dinero = document.getElementById("dinero");
        const trabajo = document.getElementById("trabajo");
        const difusion = document.getElementById("difusion");
        const formulario = document.getElementById("formulario_colaboracion");
        formulario.innerHTML = ""; 

        if (dinero.checked) {
            const form = document.createElement("form");
            form.id = "formulario_gamehub";
            form.innerHTML = 
                `<div>
                    <label>Monto:</label>
                    <input type="number" name="monto" requiered>
                </div>

                <div>
                    <h3>Tipo de aporte:</h3>
                    <label>Unico</label>
                    <input type="radio" name="tipo_aporte" value="Unico">
                    <label>Mensual</label>
                    <input type="radio" name="tipo_aporte" value="Mensual">
                </div>
                <div>
                    <h3>Medio de pago:</h3>
                    <label>Tranferencia Bancaria</label>
                    <input type="radio" name="medio_de_pago" value="Bancaria">
                    <label>Mercado Pago</label>
                    <input type="radio" name="medio_de_pago" value="Mercado">
                    <label>Fisico (Rapipago)</label>
                    <input type="radio" name="medio_de_pago" value="Fisico">
                </div>
                <div>
                    <button type="submit" class="boton_estilizado">Enviar</button>
                </div>
                <br>`;
            formulario.appendChild(form);
        }

        else if (difusion.checked) {
            const form = document.createElement("form");
            form.id = "formulario_gamehub";
            form.innerHTML = 
                `<div>
                    <h3>Redes:</h3>
                    <label>Instagram:</label>
                    <input type="text" name="instagram"><br>
                    <label>Facebook:</label>
                    <input type="text" name="facebook"><br>
                    <label>Linkeind:</label>
                    <input type="text" name="linkeind"><br>
                    <label>X(Twitter):</label>
                    <input type="text" name="twitter"><br>
                    <label>Pagina Web:</label>
                    <input type="text" name="web"><br>
                </div>

                <div>
                    <label>Frecuencia de publicación:</label>
                    <input type="text" name="frecuencia" requiered>
                </div>

                <div>
                    <label>Descargar kit de prensa:</label>
                    <input type="button" value="Descargar" class="boton_estilizado requiered>
                </div>
                <div>
                    <button type="submit" class="boton_estilizado">Enviar</button>
                </div>
                <br>`;
            formulario.appendChild(form);
        }

        else if (trabajo.checked) {
            const form = document.createElement("form");
            form.id = "formulario_gamehub";
            form.innerHTML = 
                `<div>
                    <h3>Rol:</h3>
                    <label for="Diseñador">Diseñador</label>
                    <input id="Diseñador" type="radio" name="rol">
                    <label for="Limpieza_y_Gestion">Limpieza y Gestion</label>
                    <input id="Limpieza_y_Gestion" type="radio" name="rol">
                    <label for="Tecnico">Tecnico</label>
                    <input id="Tecnico" type="radio" name="rol">
                    <label for="Coordinador">Coordinador</label>
                    <input id="Coordinador" type="radio" name="rol">
                </div>

                <div>
                    <h3>Disponibilidad:</h3>
                    <label for="Tarde">Tarde</label>
                    <input id="Tarde" type="checkbox" name="rol">
                    <label for="Mañana">Mañana</label>
                    <input id="Mañana" type="checkbox" name="rol">
                    <label for="Noche">Noche</label>
                    <input id="Noche" type="checkbox" name="rol">
                </div>

                <div>
                    <label>Zona:</label>
                    <input type="text" name="zona" requiered>
                </div>

                <div>
                    <label>Plataforma o juego preferido:</label>
                    <input type="text" name="plataforma_juego" requiered>
                </div>
                <div>
                    <button type="submit" class="boton_estilizado">Enviar</button>
                </div>
                <br>`;
            formulario.appendChild(form);
        }

        else {
            const error = document.createElement("h2");
            error.textContent = "Algo salio mal en la creacion del formulario";
            formulario.appendChild(error);
            alert("Ocurrio un error");
        }

        const form_gamehub = document.getElementById("formulario_gamehub");
        form_gamehub.addEventListener("submit", function(event) {
            event.preventDefault();
            const formulariofinal = document.getElementById("tipo_de_formulario");
            formulariofinal.innerHTML = ""; 
            const mensajefinal = document.createElement("h2");
            mensajefinal.textContent = "Muchas gracias! Pronto nos pondremos en contacto contigo ";
            formulariofinal.appendChild(mensajefinal);
            alert("Enviado con exito");
        });

    });

});