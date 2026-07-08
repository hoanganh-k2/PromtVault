FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src

COPY PromptVault.slnx ./
COPY backend/PromptVault.Domain/PromptVault.Domain.csproj backend/PromptVault.Domain/
COPY backend/PromptVault.Application/PromptVault.Application.csproj backend/PromptVault.Application/
COPY backend/PromptVault.Infrastructure/PromptVault.Infrastructure.csproj backend/PromptVault.Infrastructure/
COPY backend/PromptVault.Api/PromptVault.Api.csproj backend/PromptVault.Api/
RUN dotnet restore backend/PromptVault.Api/PromptVault.Api.csproj

COPY backend ./backend
RUN dotnet publish backend/PromptVault.Api/PromptVault.Api.csproj -c Release -o /app/publish --no-restore

FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS runtime
WORKDIR /app
COPY --from=build /app/publish .
EXPOSE 8080
ENTRYPOINT ["dotnet", "PromptVault.Api.dll"]
