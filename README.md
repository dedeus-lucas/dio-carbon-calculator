# 🌍 Calculadora de Impacto Ambiental - CO₂ Emissions

> **Desafio de Código | DIO - Digital Innovation One | Bootcamp GitHub Copilot - Código na Prática**

Demo: https://dedeus-lucas.github.io/dio-carbon-calculator/

Uma aplicação web interativa e responsiva para calcular e comparar emissões de carbono (CO₂) em trajetos brasileiros, com foco em educação ambiental e conscientização sobre impacto sustentável.

## 📌 Sobre o Desafio

Este projeto foi desenvolvido como desafio prático do **Bootcamp GitHub Copilot - Código na Prática** da DIO, focando na aplicação real de técnicas de desenvolvimento assistido por IA, boas práticas de engenharia de software e testes automatizados.

### 🤖 Uso do GitHub Copilot

O GitHub Copilot foi utilizado de forma estratégica durante todo o desenvolvimento:

- **Geração de estrutura de código** - Boilerplate HTML5 semântico, CSS modular e arquitetura JavaScript
- **Implementação de funções** - Cálculos matemáticos, validações e manipulação de dados
- **Testes automatizados** - Criação de 200+ testes unitários e de integração com Jest
- **Documentação** - Comentários descritivos, guias de uso e documentação técnica
- **Otimização** - Sugestões de melhorias de performance e boas práticas
- **Refatoração** - Melhoria de código existente com padrões profissionais

O Copilot serviu como assistente inteligente, acelerando o desenvolvimento mantendo a qualidade e permitindo foco em arquitetura e lógica de negócio.

## 🎯 Objetivo

Fornecer uma ferramenta educativa e prática para:
- Estimar emissões de carbono (CO₂) para trajetos brasileiros
- Comparar impacto de diferentes modos de transporte
- Calcular equivalência em árvores necessárias para compensação
- Promover conscientização sobre pegada de carbono

## 🚀 Tecnologias

- **HTML5** - Estrutura semântica e acessibilidade
- **CSS3** - Design responsivo, Custom Properties, BEM naming
- **JavaScript (Vanilla)** - Sem dependências, módulos separados
- **Jest** - Framework de testes automatizados
- **Node.js** - Ambiente para execução de testes

## 📁 Estrutura do Projeto

```
carbon-calculator/
├── 📄 index.html                   # HTML5 semântico com formulário interativo
├── 📄 README.md                    # Este arquivo
│
├── 📁 css/
│   └── style.css                   # CSS3 responsivo com design tokens
│
├── 📁 js/
│   ├── config.js                   # Configuração centralizada de fatores de emissão
│   ├── routes-data.js              # Banco de 40 rotas brasileiras
│   ├── calculator.js               # Lógica pura de cálculos matemáticos
│   ├── ui.js                       # Manipulação do DOM e renderização
│   └── app.js                      # Orquestração e eventos
│
└── 📁 ../tests/
    ├── routes-data.test.js         # 65+ testes de banco de rotas
    ├── calculator.test.js          # 50+ testes de cálculos
    ├── config.test.js              # 50+ testes de configuração
    └── integration.test.js         # 40+ testes de integração
```

### Arquitetura de Módulos

| Módulo | Responsabilidade | Testes |
|--------|------------------|--------|
| **routes-data.js** | Banco de 40 rotas, busca de distâncias, lista de cidades | 65+ |
| **config.js** | Fatores de emissão, metadados de transporte, conversões | 50+ |
| **calculator.js** | Cálculos puros, comparações, compensação de carbono | 50+ |
| **ui.js** | Manipulação DOM, renderização, formatação | Integração |
| **app.js** | Validação, eventos, orquestração de módulos | Integração |
| **Total** | | **200+ testes** |

## ✨ Funcionalidades

### Cálculo de Emissões de Transporte
- **40 rotas brasileiras** pré-cadastradas (São Paulo, Rio de Janeiro, Brasília, etc.)
- **4 modos de transporte** com fatores realistas:
  - 🚴 Bicicleta: 0 kg CO₂/km
  - 🚗 Carro: 0.12 kg CO₂/km
  - 🚌 Ônibus: 0.089 kg CO₂/km
  - 🚚 Caminhão: 0.936 kg CO₂/km
- Busca automática de distâncias entre cidades
- Comparação lado a lado de todos os modos

### Cálculo de Compensação de Carbono
- Conversão de emissões em quantidade de árvores necessárias
- Equivalência em toneladas de CO₂
- Conversão de unidades (kg ↔ ton, km ↔ milhas)

### Interface Responsiva
- Design mobile-first
- Datalist com autocomplete de cidades
- Validação em tempo real
- Feedback visual (erros, avisos, sucesso)
- Sem dependências externas

## 💻 Como Usar

### Aplicação Web

1. Abra `index.html` em um navegador moderno
2. Selecione a cidade de origem e destino
3. A distância é preenchida automaticamente
4. Escolha o modo de transporte
5. Clique em "Calcular Emissões"
6. Visualize o resultado em kg CO₂ e a compensação necessária

### Executar Testes

```bash
# Instalar dependências
npm install

# Executar todos os 200+ testes
npm test

# Modo observação (re-executa ao salvar)
npm run test:watch

# Gerar relatório de cobertura
npm run test:coverage

# Executar arquivo de teste específico
npm test -- calculator.test.js

# Executar teste por padrão
npm test -- -t "emissions"
```

**Cobertura de testes**: 80%+ em linhas, funções, statements e branches

## 📊 Fatores de Emissão

### Modos de Transporte (kg CO₂/km)

| Modo | Fator | Notas |
|------|-------|-------|
| 🚴 Bicicleta | 0.000 | Zero emissões |
| 🚗 Carro | 0.120 | Média de carros de passeio |
| 🚌 Ônibus | 0.089 | Por passageiro |
| 🚚 Caminhão | 0.936 | Transporte de carga |

**Fonte**: Dados baseados em estudos de Life Cycle Assessment (LCA) e normas ambientais brasileiras.

## 🔧 Arquitetura e Desenvolvimento

### Princípios de Design

- **Separação de Responsabilidades**: Cada módulo tem uma função bem definida
- **Sem Dependências Externas**: Vanilla JavaScript puro no frontend
- **Testes Abrangentes**: 200+ testes unitários e de integração
- **Código Limpo**: Nomes descritivos, funções pequenas, comentários claros
- **Acessibilidade**: HTML semântico, labels ARIA, navegação por teclado

### Fluxo de Dados

```
Entrada do Usuário (UI)
         ↓
Validação (App)
         ↓
Busca de Dados (RoutesData + Config)
         ↓
Cálculo (Calculator)
         ↓
Renderização (UI)
         ↓
Exibição (HTML/CSS)
```

### Como Estender o Projeto

#### Adicionar Novo Modo de Transporte

1. **config.js** - Adicionar fator de emissão
2. **calculator.js** - Função de cálculo já é genérica
3. **index.html** - Novo radio button no formulário
4. **tests/config.test.js** - Testar novo modo
5. **tests/calculator.test.js** - Testar cálculo

#### Adicionar Novas Rotas

1. Edite o array `routes` em **routes-data.js**
2. Testes em **tests/routes-data.test.js** já cobrem o banco

## 📚 Documentação Adicional

- **[TESTING.md](../TESTING.md)** - Guia completo de testes (70+ seções)
- **[QUICK_TEST_GUIDE.md](../QUICK_TEST_GUIDE.md)** - Referência rápida
- **[CONFIG_ARCHITECTURE.md](../CONFIG_ARCHITECTURE.md)** - Arquitetura de configuração
- **[ERROR_HANDLING.md](../ERROR_HANDLING.md)** - Tratamento de erros
- **[TEST_DOCUMENTATION_INDEX.md](../TEST_DOCUMENTATION_INDEX.md)** - Índice de documentação

## � Exemplos de Uso

### Via Interface Web

```
1. Origem: São Paulo
2. Destino: Rio de Janeiro (430 km)
3. Modo: Carro
4. Resultado: 51.6 kg CO₂
   Compensação: 2-3 árvores
```

### Via Console JavaScript

```javascript
// Calcular emissões para viagem de 100 km de carro
const emissions = Calculator.calculateEmissions(100, 'car');
console.log(emissions); // 12 kg CO₂

// Comparar todos os modos de transporte
const comparison = Calculator.compareTransportModes(430);
// { bicycle: 0, car: 51.6, bus: 38.27, truck: 402.48 }

// Calcular compensação em árvores
const offset = Calculator.calculateCarbonOffset(51.6);
console.log(offset.trees); // ~2.58 árvores
```

### Testes Automatizados

```bash
# Todos os testes
npm test

# Apenas testes de calculadora
npm test -- calculator.test.js

# Testes relacionados a emissões
npm test -- -t "emissions"

# Com relatório de cobertura
npm run test:coverage
```

## � Aprendizados e Boas Práticas

Este projeto demonstra:

✅ **Modularização JavaScript** - Separação clara de responsabilidades  
✅ **Testes Automatizados** - Cobertura de 80%+ com Jest  
✅ **CSS Moderno** - Custom Properties, BEM naming, responsividade  
✅ **HTML Semântico** - Acessibilidade e estrutura semântica  
✅ **Tratamento de Erros** - Validação robusta com feedback ao usuário  
✅ **Documentação Profissional** - Código autodocumentado e guias técnicos  
✅ **Versionamento Git** - .gitignore e estrutura profissional  

## 🌱 Próximos Passos Possíveis

- [ ] API REST para persistência de dados
- [ ] Gráficos e visualizações com Chart.js
- [ ] Integração com localStorage
- [ ] App PWA (Progressive Web App)
- [ ] Modo escuro
- [ ] Multilíngue (EN, ES, PT)
- [ ] Comparação histórica de trajetos
- [ ] Compartilhamento de resultados
- [ ] Gamificação com metas e badges

## 📄 Licença

Distribuído sob licença MIT. Este projeto é parte do curso **DIO - Digital Innovation One**.

## 🤝 Contribuições

Contribuições, sugestões e reportes de bugs são bem-vindos!

Para reportar problemas, abra uma issue descrevendo o problema e passos para reproduzir.

---

## 👨‍💻 Desenvolvido com

- ❤️ Paixão por código limpo e sustentabilidade
- 🤖 GitHub Copilot como assistente de desenvolvimento
- 📚 Boas práticas de engenharia de software
- 🧪 Testes abrangentes e documentação

**Bootcamp**: GitHub Copilot - Código na Prática  
**Plataforma**: DIO - Digital Innovation One  
**Data**: Janeiro 2026

---

**Desenvolvido para um planeta mais sustentável** 🌍
