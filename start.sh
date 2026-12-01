#!/bin/sh
./mihomo -f config.yaml &
exec node front.js
