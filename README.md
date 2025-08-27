# Tasks Manager Claude

Um sistema completo de gerenciamento de tarefas integrado com Claude AI, desenvolvido com tecnologias modernas para oferecer uma experiência robusta e inteligente.

## 🚀 Características

- **Frontend Moderno**: Interface React com TypeScript e Vite
- **Backend Robusto**: API Node.js com TypeScript e Express
- **Banco de Dados**: PostgreSQL com Drizzle ORM
- **Integração AI**: Claude AI para assistência inteligente
- **PWA**: Aplicação Web Progressiva com cache offline
- **Monitoramento**: Sistema de health checks e alertas em tempo real
- **Sincronização**: Sistema de backup e sincronização de dados

## 📁 Estrutura do Projeto

```
tasks-manager-claude/
├── frontend/          # Aplicação React/TypeScript
├── backend/           # API Node.js/TypeScript
├── dev.sh            # Script de desenvolvimento
├── Makefile          # Comandos de automação
└── README.md         # Este arquivo
```

## 🛠️ Tecnologias Utilizadas

### Frontend
- React 18
- TypeScript
- Vite
- PWA (Service Workers)
- Drizzle ORM (PGlite)
- React Router
- Tailwind CSS

### Backend
- Node.js
- TypeScript
- Express
- Drizzle ORM
- PostgreSQL
- Claude AI Integration
- MCP (Model Context Protocol)

## 🚀 Como Executar

### Pré-requisitos
- Node.js 18+
- pnpm (recomendado) ou npm
- Git

### Instalação

1. **Clone o repositório**
```bash
git clone <repository-url>
cd tasks-manager-claude
```

2. **Instale as dependências**
```bash
# Frontend
cd frontend
pnpm install

# Backend
cd ../backend
pnpm install
```

3. **Configure as variáveis de ambiente**
```bash
# Backend
cp backend/.env.example backend/.env
# Edite o arquivo .env com suas configurações
```

4. **Execute o projeto**
```bash
# Desenvolvimento completo
./dev.sh

# Ou individualmente:
# Backend
cd backend && pnpm dev

# Frontend
cd frontend && pnpm dev
```

## 📚 Documentação

- [API Documentation](./backend/TASKS_API.md)
- [Plano de Melhorias](./backend/PLANO_MELHORIAS.md)
- [Relatório de Investigação](./frontend/RELATORIO-INVESTIGACAO.md)
- [Relatório UI/UX](./frontend/RELATORIO-UI-UX.md)
- [Solução Definitiva](./frontend/SOLUCAO-DEFINITIVA.md)

## 🔧 Scripts Disponíveis

### Desenvolvimento
```bash
./dev.sh              # Inicia frontend e backend em desenvolvimento
make dev              # Alternativa usando Makefile
```

### Build
```bash
make build            # Build do frontend e backend
make build-frontend   # Apenas frontend
make build-backend    # Apenas backend
```

### Testes
```bash
make test             # Executa todos os testes
make test-frontend    # Testes do frontend
make test-backend     # Testes do backend
```

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 🆘 Suporte

Se você encontrar algum problema ou tiver dúvidas, por favor abra uma issue no repositório.

---

Desenvolvido com ❤️ usando tecnologias modernas e integração com Claude AI.
