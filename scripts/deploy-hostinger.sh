#!/usr/bin/env bash
set -euo pipefail

# Script simples de build e deploy estático para a Hostinger via rsync/SSH.
# Configure as variáveis em .env (veja .env.example) antes de executar.

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
DIST_DIR="${ROOT_DIR}/apps/web/dist"

if [[ -f "${ROOT_DIR}/.env" ]]; then
  set -a
  # shellcheck disable=SC1091
  source "${ROOT_DIR}/.env"
  set +a
fi

: "${HOSTINGER_SSH_HOST:?Defina HOSTINGER_SSH_HOST no .env}"
: "${HOSTINGER_SSH_USER:?Defina HOSTINGER_SSH_USER no .env}"
: "${HOSTINGER_REMOTE_PATH:?Defina HOSTINGER_REMOTE_PATH no .env}"
HOSTINGER_SSH_PORT="${HOSTINGER_SSH_PORT:-65002}"

echo "==> Executando testes e build de produção..."
cd "${ROOT_DIR}"
npm test
npm run build

echo "==> Publicando ${DIST_DIR}/ em ${HOSTINGER_SSH_USER}@${HOSTINGER_SSH_HOST}:${HOSTINGER_REMOTE_PATH}..."
rsync -avz --delete \
  -e "ssh -p ${HOSTINGER_SSH_PORT}" \
  "${DIST_DIR}/" \
  "${HOSTINGER_SSH_USER}@${HOSTINGER_SSH_HOST}:${HOSTINGER_REMOTE_PATH}"

echo "==> Deploy concluído com sucesso!"
