@echo off
echo ========================================
echo   Servindo App para Celular
echo ========================================
echo.

echo [1/3] Gerando build de producao...
call npm run build:prod

if %errorlevel% neq 0 (
    echo ERRO ao gerar build!
    pause
    exit /b 1
)

echo.
echo [2/3] Verificando IP local...
ipconfig | findstr /i "IPv4"

echo.
echo [3/3] Iniciando servidor...
echo.
echo ========================================
echo   Servidor iniciado!
echo.
echo   Acesse no celular usando:
echo   http://SEU_IP:8080
echo.
echo   (Substitua SEU_IP pelo IP mostrado acima)
echo ========================================
echo.
echo   Pressione Ctrl+C para parar o servidor
echo.

npx http-server dist/estudo-ingles -p 8080 -o

pause

