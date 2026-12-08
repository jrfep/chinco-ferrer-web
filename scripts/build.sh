#!/usr/bin/env bash
set -euo pipefail

QUARTO_VERSION="${QUARTO_VERSION:-1.8.27}"

# Install Quarto automatically when running in Netlify's Linux build environment
if ! command -v quarto >/dev/null 2>&1; then
  echo "Quarto not found in PATH. Installing Quarto ${QUARTO_VERSION} for Linux..."
  INSTALL_DIR="${HOME}/.local/quarto"
  mkdir -p "${INSTALL_DIR}"
  TARBALL="quarto-${QUARTO_VERSION}-linux-amd64.tar.gz"
  curl -fsSL "https://github.com/quarto-dev/quarto-cli/releases/download/v${QUARTO_VERSION}/${TARBALL}" -o "/tmp/${TARBALL}"
  tar -xzf "/tmp/${TARBALL}" -C "${INSTALL_DIR}" --strip-components=1
  rm -f "/tmp/${TARBALL}"
  export PATH="${INSTALL_DIR}/bin:${PATH}"
fi

echo "Using Quarto $(quarto --version)"

echo "==> Rendering Spanish site (root -> _site/)..."
quarto render

echo "==> Rendering English site (en/ -> _site/en/)..."
quarto render en

echo "==> Rendering German site (de/ -> _site/de/)..."
quarto render de

# Ensure shared images and scripts are present at _site root
mkdir -p _site/images _site/scripts
cp -R images/. _site/images/
cp scripts/lang-switch.js _site/scripts/lang-switch.js
cp scripts/contact-form.js _site/scripts/contact-form.js

echo "==> Build complete! Output ready in _site/"
