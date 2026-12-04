# 💅 AgendaNails

Sistema web de agendamento para estúdio de unhas. As clientes escolhem serviço, profissional, data e horário pelo site público; a equipe gerencia agenda, clientes, serviços, profissionais e disponibilidade em um painel administrativo protegido por login.

## ✨ Funcionalidades

**Site público**
- Página inicial do estúdio com contato, cidade e Instagram no rodapé
- Agendamento em passos: serviço → profissional → data e horário → dados da cliente → confirmação
- Horários livres calculados pelo servidor, de acordo com o expediente da profissional e os agendamentos já existentes

**Painel administrativo** (`/admin`)
- Login com JWT
- Agenda do dia
- Criação de novo agendamento pela equipe
- Alteração de status e reagendamento
- CRUD de clientes (com histórico de atendimentos), serviços e profissionais
- Cadastro de disponibilidade (dias e turnos de trabalho de cada profissional)

## 🧱 Tecnologias

| Camada | Stack |
|---|---|
| Back-end | Java 21, Spring Boot 4.1.2, Spring Web MVC, Spring Data JPA, Spring Security, Bean Validation |
| Autenticação | JWT (jjwt 0.12.6) com senhas em BCrypt |
| Banco de dados | PostgreSQL + migrações com Flyway |
| Front-end | React 19, TypeScript, Vite, React Router, TanStack Query, React Hook Form + Zod, Axios, date-fns, react-day-picker |
| Estilo | CSS próprio (`styles/site.css` e `styles/admin.css`) |
| Qualidade | Oxlint (front-end) |

## 📁 Estrutura do projeto

```
AgendaNails/

├── backend/                         # API REST (Spring Boot)
│   ├── src/main/java/br/com/agendanails/
│   │   ├── config/                  # SecurityConfig (CORS, rotas) e DadosIniciais (admin)
│   │   ├── controller/              # Endpoints públicos, de auth e administrativos
│   │   ├── dto/                     # Requests, responses e mappers
│   │   ├── exception/               # Exceções de negócio e handler global
│   │   ├── model/                   # Entidades JPA e StatusAgendamento
│   │   ├── repository/              # Repositórios Spring Data
│   │   ├── security/                # JwtService e JwtAuthFilter
│   │   └── service/                 # Regras de negócio
│   └── src/main/resources/
│       ├── application.yml
│       └── db/migration/            # V1 (tabelas) e V2 (dados iniciais)

└── frontend/                        # SPA (React + Vite)
    ├── public/assets/               # Imagens do site
    └── src/
        ├── components/              # admin, layout, publico e ui
        ├── hooks/                   # useReserva, useNavegacaoSite
        ├── pages/                   # publico/ e admin/
        ├── schemas/                 # Validações com Zod
        ├── services/                # Chamadas à API (Axios)
        ├── styles/
        ├── types/
        └── utils/
```

## ✅ Pré-requisitos

- [JDK 21](https://adoptium.net/)
- [Node.js](https://nodejs.org/) (versão LTS recente) e npm
- [PostgreSQL](https://www.postgresql.org/) rodando localmente na porta `5432`

O Maven não precisa estar instalado: o projeto usa o Maven Wrapper (`mvnw`).

## 🚀 Como executar

### 1. Clonar o repositório

```bash
git clone https://github.com/wallisonlucas/AgendaNails.git
cd AgendaNails
```

### 2. Criar o banco de dados

No PostgreSQL, crie o usuário e o banco usados pela configuração padrão:

```sql
CREATE USER agendanails WITH PASSWORD 'senha123';
CREATE DATABASE agendanails OWNER agendanails;
```

> Se usar outras credenciais, ajuste `spring.datasource` no `backend/src/main/resources/application.yml`.

### 3. Subir o back-end

```bash
cd backend
./mvnw spring-boot:run        # Windows: mvnw.cmd spring-boot:run
```

A API sobe em `http://localhost:8080`. Na primeira execução o Flyway cria as tabelas (`V1`) e insere dados de exemplo (`V2`): 5 serviços, 2 profissionais (Ana e Beatriz) e expediente de segunda a sexta, das 09h às 12h e das 14h às 18h. Também é criado um usuário administrador inicial.

### 4. Subir o front-end

```bash
cd frontend
cp .env.example .env          # Windows: copy .env.example .env
npm install
npm run dev
```

O site abre em `http://localhost:5173` e o painel em `http://localhost:5173/admin/login`.

