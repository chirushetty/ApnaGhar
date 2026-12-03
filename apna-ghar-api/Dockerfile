# ApnaGhar API — build context: apna-ghar-api/
#   docker build -t apnaghar-api ./apna-ghar-api
#   docker run -p 5105:8080 -e Jwt__Key=<at least 32 chars> apnaghar-api

FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src
# Restore first so the package layer is cached across source-only changes.
COPY src/ApnaGhar.Api/ApnaGhar.Api.csproj src/ApnaGhar.Api/
RUN dotnet restore src/ApnaGhar.Api/ApnaGhar.Api.csproj
COPY src/ src/
RUN dotnet publish src/ApnaGhar.Api/ApnaGhar.Api.csproj -c Release -o /app/publish --no-restore /p:UseAppHost=false

FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS final
WORKDIR /app
COPY --from=build /app/publish .
# SQLite file and uploaded images must be writable by the non-root app user and survive restarts:
# mount volumes at /app/data and /app/wwwroot/uploads.
RUN mkdir -p /app/data /app/wwwroot/uploads && chown -R "$APP_UID" /app/data /app/wwwroot
USER $APP_UID
ENV ASPNETCORE_HTTP_PORTS=8080 \
    ConnectionStrings__Default="Data Source=/app/data/apnaghar.db"
EXPOSE 8080
VOLUME ["/app/data", "/app/wwwroot/uploads"]
# Jwt__Key is required at runtime (startup fails without it) — pass it as an env var / platform secret.
ENTRYPOINT ["dotnet", "ApnaGhar.Api.dll"]
