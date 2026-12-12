---
title: "Threat Engine ONNX"
description: "Real-time nginx ML ensemble with sub-millisecond CPU inference"
app: "launch"
version: "v1.0"
date: "2026-10-20"
link: "https://github.com/ArenRedd/ai-threat-detection"
---

# Detection Pipeline
- 3-model ML ensemble (Autoencoder + Random Forest + Isolation Forest) exported to **ONNX**
- 4-stage async pipeline extracting 35-dimensional feature vectors from nginx logs
- ModSecurity CRS-inspired rules for SQLi, XSS, SSRF, and Log4Shell
- Live WebSocket alert stream to a React 19 dashboard
