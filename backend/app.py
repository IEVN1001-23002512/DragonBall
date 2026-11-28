from flask import Flask, jsonify, request
from flask_cors import CORS
import requests

app = Flask(__name__)

# Permitir conexiones desde Angular
CORS(app, resources={
    r"/api/*": {
        "origins": [
            "http://localhost:4200",
            "http://127.0.0.1:4200",
            "https://dragonball-4dfy.onrender.com"
        ]
    }
})

# URL de Dragon Ball API
API_URL = "https://dragonball-api.com/api"


# Comprobar que Flask está funcionando
@app.route('/api/estado', methods=['GET'])
def estado():

    return jsonify({
        "mensaje": "Backend funcionando correctamente"
    })


# Obtener personajes
@app.route('/api/personajes', methods=['GET'])
def obtener_personajes():

    # Parámetros de paginación
    page = request.args.get('page', default=1, type=int)
    limit = request.args.get('limit', default=100, type=int)

    # Validar parámetros
    if page < 1 or limit < 1 or limit > 100:
        return jsonify({
            "error": "Los parámetros de paginación no son válidos"
        }), 400

    try:

        respuesta = requests.get(
            f"{API_URL}/characters",
            params={
                "page": page,
                "limit": limit
            },
            timeout=15
        )

        respuesta.raise_for_status()

        # Devolver la información obtenida
        return jsonify(respuesta.json())

    except requests.Timeout:

        return jsonify({
            "error": "La API tardó demasiado en responder"
        }), 504

    except requests.RequestException as error:

        app.logger.exception(
            "Error al consultar Dragon Ball API"
        )

        return jsonify({
            "error": "No se pudo obtener la información de Dragon Ball API"
        }), 502


# Obtener información detallada de un personaje
@app.route('/api/personajes/<int:personaje_id>', methods=['GET'])
def obtener_detalle_personaje(personaje_id):

    try:

        respuesta = requests.get(
            f"{API_URL}/characters/{personaje_id}",
            timeout=15
        )

        if respuesta.status_code == 404:

            return jsonify({
                "error": "Personaje no encontrado"
            }), 404

        respuesta.raise_for_status()

        return jsonify(respuesta.json())

    except requests.Timeout:

        return jsonify({
            "error": "La consulta tardó demasiado en responder"
        }), 504

    except requests.RequestException:

        app.logger.exception(
            "Error al consultar los detalles del personaje"
        )

        return jsonify({
            "error": "No se pudieron obtener los detalles del personaje"
        }), 502

# Iniciar servidor
if __name__ == '__main__':

    app.run(
        host='127.0.0.1',
        port=5000,
        debug=True
    )