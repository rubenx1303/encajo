#!/bin/sh
# Ejecuta el flujo una vez con n8n en Docker. Usa datos/ y privado/ de la carpeta actual.
set -e
mkdir -p casa datos privado
sudo chown -R 1000:1000 casa datos privado
docker run --rm --network host --entrypoint sh \
  -e N8N_DIAGNOSTICS_ENABLED=false -e N8N_VERSION_NOTIFICATIONS_ENABLED=false -e N8N_PERSONALIZATION_ENABLED=false \
  -e EXECUTIONS_DATA_SAVE_ON_SUCCESS=none -e NODE_OPTIONS=--max-old-space-size=4096 -e N8N_RUNNERS_MAX_OLD_SPACE_SIZE=4096 \
  -v "$PWD/casa:/home/node/.n8n" -v "$PWD/datos:/home/node/.n8n-files/datos" -v "$PWD/privado:/home/node/.n8n-files/privado:ro" -v "$PWD/n8n:/flujos:ro" \
  docker.n8n.io/n8nio/n8n:2.50.21 -c '
    n8n import:credentials --input=/home/node/.n8n-files/privado/credenciales.json > /home/node/.n8n/salida.txt 2>&1 && n8n import:workflow --input=/flujos/encajo.json >> /home/node/.n8n/salida.txt 2>&1 && n8n execute --id=encajoDiario00001 >> /home/node/.n8n/salida.txt 2>&1' && fin=0 || fin=$?
sudo chown -R "$(id -u):$(id -g)" casa datos privado
# Solo se enseñan los errores, nunca los mensajes ni el perfil.
if [ "$fin" -ne 0 ]; then echo "n8n ha terminado con el código $fin"; grep -aiE '^ *("message"|error|.*problem)' casa/salida.txt | cut -c1-300 | sort -u | head -15; fi
rm -rf casa
exit "$fin"
