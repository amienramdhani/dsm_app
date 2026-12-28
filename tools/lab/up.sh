#!/bin/bash
mkdir -p /run/mysqld; chown mysql /run/mysqld
mysqladmin ping >/dev/null 2>&1 || { nohup mariadbd-safe >/tmp/my.log 2>&1 & for i in $(seq 20); do sleep 1; mysqladmin ping >/dev/null 2>&1 && break; done; }
curl -s -o /dev/null 127.0.0.1:8777/index.php || { cd /tmp/lab/dsm; PHP_CLI_SERVER_WORKERS=4 nohup php -d display_errors=0 -d memory_limit=1024M -S 127.0.0.1:8777 >/tmp/php.log 2>&1 & sleep 2; }
curl -s -o /dev/null -w "lab %{http_code}\n" 127.0.0.1:8777/index.php
