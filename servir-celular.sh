#!/bin/bash

echo "========================================"
echo "  Servindo App para Celular"
echo "========================================"
echo ""

echo "[1/3] Gerando build de produção..."
npm run build:prod

if [ $? -ne 0 ]; then
    echo "ERRO ao gerar build!"
    exit 1
fi

echo ""
echo "[2/3] Verificando IP local..."
if [[ "$OSTYPE" == "darwin"* ]]; then
    # macOS
    ifconfig | grep "inet " | grep -v 127.0.0.1
else
    # Linux
    ip addr show | grep "inet " | grep -v 127.0.0.1
fi

echo ""
echo "[3/3] Iniciando servidor..."
echo ""
echo "========================================"
echo "  Servidor iniciado!"
echo ""
echo "  Acesse no celular usando:"
echo "  http://SEU_IP:8080"
echo ""
echo "  (Substitua SEU_IP pelo IP mostrado acima)"
echo "========================================"
echo ""
echo "  Pressione Ctrl+C para parar o servidor"
echo ""

npx http-server dist/estudo-ingles -p 8080 -o

