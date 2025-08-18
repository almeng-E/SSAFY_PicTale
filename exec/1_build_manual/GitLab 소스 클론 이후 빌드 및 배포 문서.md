
# 📄 GitLab 소스 클론 이후 빌드 및 배포 문서 (PicTale)

## I. 개요

### 1. 프로젝트 개요

PicTale은 **AI 기반 그림책 생성 서비스**입니다.
사용자가 원하는 주제를 선택하면 GPT 기반 텍스트와 Imagen 기반 이미지를 생성하여 맞춤형 그림책을 제작할 수 있습니다.
프로젝트는 **Spring Boot 백엔드, FastAPI AI 서버, React 프론트엔드**로 구성되어 있으며, Jenkins를 통해 CI/CD 배포를 지원합니다.

---

### 2. 프로젝트 사용 도구

* **이슈 관리** : Jira
* **형상 관리** : GitLab
* **커뮤니케이션** : Notion, Mattermost
* **디자인** : Figma
* **CI/CD** : Jenkins
* **클라우드 인프라** : AWS EC2 (Ubuntu 22.04 LTS)
* **웹 서버** : Nginx 1.18.0

---

### 3. 개발환경

* **Java/JDK** : OpenJDK 21
* **Spring Boot** : 3.5.4
* **빌드 도구** : Maven Wrapper (`./mvnw`)
* **Node.js** : 22.x
* **npm** : 10.x
* **Python** : 3.10
* **DBMS** : MySQL 8.0
* **캐시/메시징** : Redis, Kafka
* **IDE 권장** : IntelliJ IDEA 2024.x

---

### 4. 외부 서비스

* **OpenAI API** : 텍스트 생성
* **Google Imagen 3.0** : 그림책 이미지 생성 (GMS Proxy 경유)
* **Kafka** : 알림/이벤트 메시징
* **Redis** : 캐시/세션 관리
* **Google/Kakao OAuth2** : 소셜 로그인
* **SMTP 메일 서버** : 회원가입/알림 메일 전송

---

### 5. Gitignore 처리한 핵심 키들

* **Spring** : `application.properties`, `application.yml`
* **AI 서버** : `ai/.env`
* **프론트엔드** : `frontend/.env.release`
* **Jenkins** : `/var/lib/jenkins/secrets/application.properties, /var/lib/jenkins/secrets/.env.release /var/lib/jenkins/secrets/.env`

---

## II. 빌드

### 1. 환경변수 형태

#### 📌 Backend (application.properties)

```properties
spring.datasource.url=jdbc:mysql://<DB_HOST>:3306/pictale
spring.datasource.username=<DB_USER>
spring.datasource.password=***
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver
spring.jpa.hibernate.ddl-auto=update

spring.data.redis.host=<REDIS_HOST>
spring.data.redis.port=6379
spring.data.redis.password=***

spring.kafka.bootstrap-servers=<KAFKA_HOST>:9092
spring.kafka.consumer.group-id=notice_group

spring.mail.host=smtp.gmail.com
spring.mail.port=587
spring.mail.username=<MAIL_USER>
spring.mail.password=***

spring.security.oauth2.client.registration.google.client-id=***
spring.security.oauth2.client.registration.google.client-secret=***
spring.security.oauth2.client.registration.kakao.client-id=***
spring.security.oauth2.client.registration.kakao.client-secret=***

jwt.secret.key=***

spring.ai.openai.api-key=***
spring.ai.server.url=http://localhost:8000
```

---

#### 📌 AI 서버 (.env)

```env
DB_URL=mysql+pymysql://chaeha:10whcogk1234!@13.124.10.155:3306/pictale?charset=utf8mb4
GMS_KEY=S13P11B210-92648eb8-299d-4e91-9daf-f8b3ce334684
IMAGE_SAVE_DIR=/data/uploads/tale
IMAGE_BASE_URL=http://i13b210.p.ssafy.io/uploads/tale
```

---

#### 📌 프론트엔드 (.env)

```env
VITE_KAKAO_CLIENT_ID=22ffaf933cdb2c17284a09423f0be31b
VITE_GOOGLE_CLIENT_ID=976909833585-v93mrmmmdn2deg73opqcsuf90b9gtqhd.apps.googleusercontent.com
VITE_KAKAO_REDIRECT_URI=https://i13b210.p.ssafy.io/onboarding/kakao-callback
VITE_GOOGLE_REDIRECT_URI=https://i13b210.p.ssafy.io/onboarding/oauth-callback
VITE_SERVER_URL=https://i13b210.p.ssafy.io/api
```

---

### 2. 빌드하기

#### 📌 Backend (Spring Boot)

```bash
cd backend/Pictale
./mvnw clean package -DskipTests
```

#### 📌 AI 서버 (FastAPI)

```bash
cd ai
python3 -m venv venv
source venv/bin/activate
pip install --upgrade pip
pip install -r requirements.txt
```

#### 📌 Frontend (React)

```bash
cd frontend
npm install
npm run build
```

---

## III. 배포

### 1. Backend 실행

```bash
fuser -k 8081/tcp || true
nohup java -jar target/Pictale-0.0.1-SNAPSHOT.war > /var/lib/jenkins/jenkins_app.log 2>&1 &
```

### 2. AI 서버 실행

```bash
fuser -k 8000/tcp || true
nohup bash -c "source venv/bin/activate && uvicorn app.main:app --host 0.0.0.0 --port 8000" > fastapi.log 2>&1 &
```

### 3. Frontend 빌드 (Nginx 배포)

```bash
sudo rm -rf /var/www/html/*
sudo cp -r frontend/dist/* /var/www/html/
```

---

## IV. Nginx 설정

📌 `/etc/nginx/sites-available/pictale.conf`

```nginx
server {

    server_name i13b210.p.ssafy.io;

    root /var/www/react;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }


    location /uploads/ {
        alias /data/uploads/;   
        autoindex on;        
    }

    location /api/ {
        proxy_pass http://localhost:8081/api/v1/;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    location /api/sse/ {
        proxy_pass http://localhost:8081/api/v1/sse/;  
        proxy_http_version 1.1;
        proxy_set_header Connection '';
        proxy_set_header Host $host;
        proxy_buffering off;
        proxy_read_timeout 3600s;
        proxy_send_timeout 3600s;
    }

    listen [::]:443 ssl ipv6only=on; # managed by Certbot
    listen 443 ssl; # managed by Certbot
    ssl_certificate /etc/letsencrypt/live/i13b210.p.ssafy.io/fullchain.pem; # managed by Certbot
    ssl_certificate_key /etc/letsencrypt/live/i13b210.p.ssafy.io/privkey.pem; # managed by Certbot
    include /etc/letsencrypt/options-ssl-nginx.conf; # managed by Certbot
    ssl_dhparam /etc/letsencrypt/ssl-dhparams.pem; # managed by Certbot

}
server {
    if ($host = i13b210.p.ssafy.io) {
        return 301 https://$host$request_uri;
    } # managed by Certbot


    listen 80;
    listen [::]:80;

    server_name i13b210.p.ssafy.io;
    return 404; # managed by Certbot


}
```

적용:

```bash
sudo ln -s /etc/nginx/sites-available/pictale.conf /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

---

## V. SSL 인증서 (HTTPS)

### 1) Certbot 설치

```bash
sudo apt update
sudo apt install certbot python3-certbot-nginx -y
```

### 2) 인증서 발급 & 자동 적용

```bash
sudo certbot --nginx -d i13b210.p.ssafy.io
```

### 3) 자동 갱신 크론탭 등록

```bash
sudo crontab -e
```

```cron
0 3 * * * certbot renew --quiet
```

---

## VI. 서비스 이용 방법

1. **카카오 OAuth 로그인**

   * 카카오 개발자 콘솔 → 애플리케이션 등록 후 Client ID/Secret 발급
   * `application.properties`에 등록

2. **구글 OAuth 로그인**

   * 구글 클라우드 콘솔 → OAuth 동의 화면 및 Client ID 발급
   * Redirect URI를 실제 배포 도메인 기준으로 설정

3. **메일 발송 (SMTP)**

   * Gmail SMTP 또는 사내 SMTP 계정 필요
   * `spring.mail.*` 값 세팅

4. **AI 서버 (텍스트/이미지 생성)**

   * OpenAI API Key (`spring.ai.openai.api-key`) 필요
   * Google Imagen API는 `GMS_KEY` 기반 호출

---

## VII. Jenkins 파이프라인

```groovy
pipeline {
    agent any
    
    tools {
        jdk 'JDK_21' 
        nodejs 'Node_22'
    }

    stages {
        stage('Copy Config') {
            steps {
                sh '''
                mkdir -p backend/Pictale/src/main/resources
                cp /var/lib/jenkins/secrets/application.properties backend/Pictale/src/main/resources/application.properties
                cp /var/lib/jenkins/secrets/.env.release frontend/.env
                '''
            }
        }

        stage('Checkout') {
            steps {
                git branch: 'release',
                    url: 'https://lab.ssafy.com/s13-webmobile2-sub1/S13P11B210.git',
                    credentialsId: 'gitlab-S13P11B210-token'
            }
        }

        stage('Build Backend') {
            steps {
                dir('backend/Pictale') {
                    sh 'chmod +x mvnw'
                    sh './mvnw clean package -DskipTests'
                }
            }
        }

        stage('Restart App') {
            steps {
                dir('backend/Pictale') {
                    sh '''
                    fuser -k 8081/tcp || true
                    nohup env JENKINS_NODE_COOKIE=dontKillMe java -jar target/Pictale-0.0.1-SNAPSHOT.war > /var/lib/jenkins/jenkins_app.log 2>&1 &
                    ps aux | grep Pictale || echo "Pictale process not running"
                    '''
                }
            }
        }
        stage('Copy .env') {
            steps {
                dir('ai') {
                    sh '''
                    # 기존 .env 제거 후 시크릿 폴더에서 복사
                    rm -f .env
                    cp /var/lib/jenkins/secrets/.env .env
                    chmod 600 .env
                    '''
                }
            }
        }

        stage('Build FastAPI Dependencies') {
            steps {
                dir('ai') {
                    sh '''
                    python3 -m venv venv
                    . venv/bin/activate
                    pip install --upgrade pip
                    pip install -r requirements.txt
                    '''
                }
            }
        }

        
        stage('Restart FastAPI Server') {
            steps {
                dir('ai') {
                    sh '''
                    # 기존 FastAPI 프로세스 종료 (uvicorn 포트 예: 8000)
                    fuser -k 8000/tcp || true
        
                    # FastAPI 서버 백그라운드 실행
                    nohup env JENKINS_NODE_COOKIE=dontKillMe bash -c "source venv/bin/activate && uvicorn app.main:app --reload --host 0.0.0.0 --port 8000" > fastapi.log 2>&1 &
                    '''
                }
            }
        }
        
        stage('Build Frontend') {
            steps {
                dir('frontend') {
                    sh 'npm install -D @types/node'
                    sh 'npm install react react-dom'
                    sh 'npm install -D typescript @types/react @types/react-dom vite'
                    sh 'node -v && npm -v'
                    sh 'npm install'
                    sh 'npm run build'
                }
            }
        }
        stage('Deploy Frontend') {
            steps {
                sh '''
                rm -rf /var/www/react/*
                cp -r frontend/dist/* /var/www/react/
                '''
            }
        }
    }

    post {
        success {
            echo 'Build and deployment succeeded!'
        }
        failure {
            echo 'Build or deployment failed!'
        }
    }
}

```
