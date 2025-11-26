@ECHO OFF
SET DIR=%~dp0
SET WRAPPER_JAR=%DIR%gradle\wrapper\gradle-wrapper.jar

IF EXIST "%WRAPPER_JAR%" (
    IF DEFINED JAVA_HOME (
        "%JAVA_HOME%\bin\java" -jar "%WRAPPER_JAR%" %*
    ) ELSE (
        java -jar "%WRAPPER_JAR%" %*
    )
) ELSE (
    ECHO Gradle wrapper jar não encontrado. Usando o Gradle instalado no sistema.
    gradle %*
)
