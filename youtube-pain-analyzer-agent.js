#!/usr/bin/env node

/**
 * YOUTUBE PAIN ANALYZER AGENT
 *
 * Desenvolvido por: Ana Alves - CLAUDIUM Engine
 * Versão: 1.0.0
 *
 * Transforma comentários do YouTube em produtos digitais lucrativos
 * utilizando análise de IA para identificar dores, necessidades e
 * oportunidades de mercado.
 */

import Anthropic from '@anthropic-ai/sdk';
import fs from 'fs/promises';
import path from 'path';

// ==========================================
// CONFIGURAÇÕES
// ==========================================

const CONFIG = {
  MODEL: 'claude-sonnet-4-5-20250929',
  MAX_TOKENS: 16000,
  TEMPERATURE: 0.7,
  DEFAULT_INPUT_FILE: 'comentarios_youtube.txt',
  MIN_COMMENTS: 10,
  MAX_COMMENTS: 200,
};

// ==========================================
// CLASSE PRINCIPAL
// ==========================================

class YouTubePainAnalyzer {
  constructor() {
    this.client = null;
    this.apiKey = process.env.ANTHROPIC_API_KEY;
  }

  /**
   * Inicializa o cliente da API
   */
  async initialize() {
    if (!this.apiKey) {
      throw new Error(
        '❌ ERRO: Variável de ambiente ANTHROPIC_API_KEY não encontrada.\n\n' +
        'Configure sua chave de API:\n' +
        '  Windows (PowerShell): $env:ANTHROPIC_API_KEY="sua-chave-aqui"\n' +
        '  Linux/Mac: export ANTHROPIC_API_KEY="sua-chave-aqui"\n\n' +
        'Obtenha sua chave em: https://console.anthropic.com/'
      );
    }

    this.client = new Anthropic({
      apiKey: this.apiKey,
    });

    console.log('✅ Cliente API inicializado com sucesso');
  }

  /**
   * Lê o arquivo de comentários
   */
  async readComments(filePath) {
    console.log(`\n📖 Lendo arquivo: ${filePath}`);

    try {
      const content = await fs.readFile(filePath, 'utf-8');
      const comments = content
        .split('\n')
        .map(line => line.trim())
        .filter(line => line.length > 0);

      console.log(`✅ ${comments.length} comentários encontrados`);

      // Validações
      if (comments.length < CONFIG.MIN_COMMENTS) {
        throw new Error(
          `❌ Mínimo de ${CONFIG.MIN_COMMENTS} comentários necessários. ` +
          `Encontrados: ${comments.length}`
        );
      }

      if (comments.length > CONFIG.MAX_COMMENTS) {
        console.log(`⚠️  Limitando análise aos primeiros ${CONFIG.MAX_COMMENTS} comentários`);
        return comments.slice(0, CONFIG.MAX_COMMENTS);
      }

      return comments;
    } catch (error) {
      if (error.code === 'ENOENT') {
        throw new Error(
          `❌ Arquivo não encontrado: ${filePath}\n\n` +
          'Certifique-se de que o arquivo existe e está no diretório correto.'
        );
      }
      throw error;
    }
  }

  /**
   * Cria o prompt para análise de comentários
   */
  createAnalysisPrompt(comments) {
    return `# MISSÃO: ANÁLISE DE DORES E GERAÇÃO DE PRODUTOS DIGITAIS

Você é um especialista em análise de mercado e criação de infoprodutos. Sua tarefa é analisar comentários do YouTube para identificar dores reais e criar produtos digitais lucrativos.

## COMENTÁRIOS PARA ANÁLISE (${comments.length} total):

${comments.map((c, i) => `${i + 1}. ${c}`).join('\n')}

## TAREFA:

Analise profundamente esses comentários e retorne um JSON VÁLIDO com a seguinte estrutura:

\`\`\`json
{
  "analise_geral": {
    "total_comentarios_analisados": ${comments.length},
    "nivel_confianca_analise": "ALTO/MÉDIO/BAIXO",
    "nichos_identificados": ["nicho1", "nicho2"],
    "insights_principais": ["insight1", "insight2", "insight3"]
  },
  "dores_identificadas": [
    {
      "id": 1,
      "dor_principal": "Descrição clara da dor",
      "categoria": "Produtividade/Saúde/Finanças/Relacionamento/Carreira/etc",
      "frequencia_mencoes": 15,
      "intensidade_emocional": 8.5,
      "urgencia_percebida": 9.0,
      "palavras_chave": ["palavra1", "palavra2"],
      "citacoes_exemplo": ["exemplo1", "exemplo2"],
      "segmento_alvo": "Descrição do público",
      "score_potencial": 92
    }
  ],
  "produtos_gerados": [
    {
      "id": 1,
      "nome_produto": "Nome comercial atraente",
      "dor_resolvida_id": 1,
      "formato": "E-book/Planilha/Checklist/Curso/Template/etc",
      "preco_sugerido_brl": 47,
      "tempo_criacao_horas": 12,
      "investimento_minimo_trafego_brl": 300,
      "roi_estimado_30dias_percent": 400,
      "score_potencial": 95,
      "descricao_produto": "O que o produto entrega",
      "estrutura_conteudo": {
        "modulos_principais": ["Módulo 1", "Módulo 2"],
        "bonus_sugeridos": ["Bônus 1", "Bônus 2"],
        "garantia": "30 dias"
      },
      "estrategia_lancamento": {
        "hook_criativo": "Pergunta impactante ou afirmação provocativa",
        "angulo_copy": "Urgência/Dor/Transformação/Prova Social",
        "estrutura_funil": "VSL → Tripwire → Upsell",
        "orcamento_meta_ads_brl": 500,
        "publico_alvo_detalhado": {
          "idade": "25-45",
          "genero": "Todos/Feminino/Masculino",
          "interesses": ["interesse1", "interesse2"],
          "dores_especificas": ["dor1", "dor2"]
        },
        "criativos_sugeridos": [
          {
            "tipo": "Imagem/Vídeo",
            "tema": "Descrição do criativo",
            "call_to_action": "CTA específico"
          }
        ]
      },
      "validacao_mercado": {
        "concorrentes_similares": ["Produto A", "Produto B"],
        "diferenciais_competitivos": ["diferencial1", "diferencial2"],
        "barreiras_entrada": "Baixa/Média/Alta"
      }
    }
  ],
  "recomendacoes_executivas": {
    "top_3_produtos": [
      {
        "produto_id": 1,
        "justificativa": "Por que este produto deve ser priorizado",
        "risco_estimado": "Baixo/Médio/Alto",
        "tempo_validacao_dias": 7
      }
    ],
    "roadmap_execucao": {
      "fase_1_validacao": {
        "dias": "1-2",
        "acoes": ["ação1", "ação2"]
      },
      "fase_2_mvp": {
        "dias": "3-7",
        "acoes": ["ação1", "ação2"]
      },
      "fase_3_trafego": {
        "dias": "8-14",
        "acoes": ["ação1", "ação2"]
      },
      "fase_4_otimizacao": {
        "dias": "15-30",
        "acoes": ["ação1", "ação2"]
      }
    },
    "alertas_importantes": ["alerta1", "alerta2"]
  }
}
\`\`\`

## REGRAS IMPORTANTES:

1. **Identifique 5-15 dores distintas** (não repita dores similares)
2. **Gere exatamente 10 produtos digitais** ordenados por score de potencial
3. **Seja específico e acionável** em todas as recomendações
4. **Priorize produtos com:**
   - Baixo tempo de criação (< 72 horas)
   - Alto ROI (> 300%)
   - Baixo investimento inicial (< R$ 1.000)
5. **Use dados reais dos comentários** para justificar cada escolha
6. **Retorne APENAS o JSON**, sem texto adicional antes ou depois

IMPORTANTE: O JSON deve ser válido e parseável. Use aspas duplas para strings.`;
  }

  /**
   * Analisa os comentários usando Claude
   */
  async analyzeComments(comments) {
    console.log('\n🧠 Iniciando análise com IA...\n');
    console.log('⏳ Isso pode levar 2-5 minutos dependendo da quantidade de comentários\n');

    const prompt = this.createAnalysisPrompt(comments);

    try {
      const message = await this.client.messages.create({
        model: CONFIG.MODEL,
        max_tokens: CONFIG.MAX_TOKENS,
        temperature: CONFIG.TEMPERATURE,
        messages: [
          {
            role: 'user',
            content: prompt
          }
        ]
      });

      console.log('✅ Análise concluída!');

      // Extrair o conteúdo JSON da resposta
      const responseText = message.content[0].text;

      // Tentar encontrar JSON na resposta
      let jsonText = responseText;

      // Remover possíveis blocos de código markdown
      const jsonMatch = responseText.match(/```(?:json)?\s*([\s\S]*?)```/);
      if (jsonMatch) {
        jsonText = jsonMatch[1];
      }

      // Parse do JSON
      const analysis = JSON.parse(jsonText.trim());

      return analysis;
    } catch (error) {
      if (error instanceof SyntaxError) {
        console.error('❌ Erro ao parsear JSON da resposta:', error.message);
        throw new Error('A IA retornou um JSON inválido. Tente novamente.');
      }
      throw error;
    }
  }

  /**
   * Gera o relatório em Markdown
   */
  async generateReport(analysis) {
    const timestamp = new Date().toISOString().split('T')[0];
    const filename = `relatorio-produtos-${timestamp}.md`;

    console.log(`\n📝 Gerando relatório: ${filename}`);

    const report = this.formatMarkdownReport(analysis);

    await fs.writeFile(filename, report, 'utf-8');

    console.log(`✅ Relatório salvo: ${filename}`);
    return filename;
  }

  /**
   * Formata o relatório em Markdown
   */
  formatMarkdownReport(data) {
    const timestamp = new Date().toLocaleString('pt-BR');

    return `# 🎯 RELATÓRIO DE ANÁLISE - YOUTUBE PAIN ANALYZER

**Gerado em:** ${timestamp}
**Desenvolvido por:** Ana Alves - CLAUDIUM Engine
**Versão:** 1.0.0

---

## 📊 RESUMO EXECUTIVO

- **Comentários Analisados:** ${data.analise_geral.total_comentarios_analisados}
- **Nível de Confiança:** ${data.analise_geral.nivel_confianca_analise}
- **Nichos Identificados:** ${data.analise_geral.nichos_identificados.join(', ')}
- **Dores Distintas Encontradas:** ${data.dores_identificadas.length}
- **Produtos Gerados:** ${data.produtos_gerados.length}

### 💡 Insights Principais

${data.analise_geral.insights_principais.map((insight, i) => `${i + 1}. ${insight}`).join('\n')}

---

## 🔥 DORES IDENTIFICADAS (Top ${Math.min(10, data.dores_identificadas.length)})

${data.dores_identificadas.slice(0, 10).map((dor, i) => `
### ${i + 1}. ${dor.dor_principal}

- **Categoria:** ${dor.categoria}
- **Frequência:** ${dor.frequencia_mencoes} menções
- **Intensidade Emocional:** ${dor.intensidade_emocional}/10
- **Urgência:** ${dor.urgencia_percebida}/10
- **Score de Potencial:** ${dor.score_potencial}/100
- **Segmento Alvo:** ${dor.segmento_alvo}
- **Palavras-chave:** ${dor.palavras_chave.join(', ')}

**Citações Exemplo:**
${dor.citacoes_exemplo.map(c => `> "${c}"`).join('\n')}
`).join('\n---\n')}

---

## 💰 TOP 10 PRODUTOS DIGITAIS RECOMENDADOS

${data.produtos_gerados.map((produto, i) => `
### ${i + 1}. ${produto.nome_produto} (Score: ${produto.score_potencial}/100)

#### 📦 Informações do Produto

- **Formato:** ${produto.formato}
- **Preço Sugerido:** R$ ${produto.preco_sugerido_brl}
- **Tempo de Criação:** ${produto.tempo_criacao_horas}h
- **Investimento Mínimo (Tráfego):** R$ ${produto.investimento_minimo_trafego_brl}
- **ROI Estimado (30 dias):** ${produto.roi_estimado_30dias_percent}%
- **Dor Resolvida:** #${produto.dor_resolvida_id}

**Descrição:**
${produto.descricao_produto}

#### 📚 Estrutura do Conteúdo

**Módulos Principais:**
${produto.estrutura_conteudo.modulos_principais.map(m => `- ${m}`).join('\n')}

**Bônus Sugeridos:**
${produto.estrutura_conteudo.bonus_sugeridos.map(b => `- ${b}`).join('\n')}

**Garantia:** ${produto.estrutura_conteudo.garantia}

#### 🚀 Estratégia de Lançamento

**Hook Criativo:**
"${produto.estrategia_lancamento.hook_criativo}"

**Ângulo de Copy:** ${produto.estrategia_lancamento.angulo_copy}
**Estrutura de Funil:** ${produto.estrategia_lancamento.estrutura_funil}
**Orçamento Meta Ads:** R$ ${produto.estrategia_lancamento.orcamento_meta_ads_brl}

**Público-Alvo:**
- Idade: ${produto.estrategia_lancamento.publico_alvo_detalhado.idade}
- Gênero: ${produto.estrategia_lancamento.publico_alvo_detalhado.genero}
- Interesses: ${produto.estrategia_lancamento.publico_alvo_detalhado.interesses.join(', ')}

**Dores Específicas do Público:**
${produto.estrategia_lancamento.publico_alvo_detalhado.dores_especificas.map(d => `- ${d}`).join('\n')}

**Criativos Sugeridos:**
${produto.estrategia_lancamento.criativos_sugeridos.map((c, idx) => `
${idx + 1}. **${c.tipo}:** ${c.tema}
   *CTA:* "${c.call_to_action}"`).join('\n')}

#### 🎯 Validação de Mercado

**Concorrentes Similares:**
${produto.validacao_mercado.concorrentes_similares.join(', ')}

**Diferenciais Competitivos:**
${produto.validacao_mercado.diferenciais_competitivos.map(d => `- ${d}`).join('\n')}

**Barreiras de Entrada:** ${produto.validacao_mercado.barreiras_entrada}
`).join('\n---\n')}

---

## 🏆 RECOMENDAÇÕES EXECUTIVAS

### Top 3 Produtos Para Começar AGORA

${data.recomendacoes_executivas.top_3_produtos.map((rec, i) => `
#### ${i + 1}. Produto #${rec.produto_id} - ${data.produtos_gerados.find(p => p.id === rec.produto_id)?.nome_produto}

**Justificativa:**
${rec.justificativa}

**Risco Estimado:** ${rec.risco_estimado}
**Tempo para Validação:** ${rec.tempo_validacao_dias} dias
`).join('\n')}

### 📅 Roadmap de Execução

#### Fase 1: Validação (Dias ${data.recomendacoes_executivas.roadmap_execucao.fase_1_validacao.dias})
${data.recomendacoes_executivas.roadmap_execucao.fase_1_validacao.acoes.map(a => `- [ ] ${a}`).join('\n')}

#### Fase 2: MVP (Dias ${data.recomendacoes_executivas.roadmap_execucao.fase_2_mvp.dias})
${data.recomendacoes_executivas.roadmap_execucao.fase_2_mvp.acoes.map(a => `- [ ] ${a}`).join('\n')}

#### Fase 3: Tráfego Pago (Dias ${data.recomendacoes_executivas.roadmap_execucao.fase_3_trafego.dias})
${data.recomendacoes_executivas.roadmap_execucao.fase_3_trafego.acoes.map(a => `- [ ] ${a}`).join('\n')}

#### Fase 4: Otimização (Dias ${data.recomendacoes_executivas.roadmap_execucao.fase_4_otimizacao.dias})
${data.recomendacoes_executivas.roadmap_execucao.fase_4_otimizacao.acoes.map(a => `- [ ] ${a}`).join('\n')}

### ⚠️ Alertas Importantes

${data.recomendacoes_executivas.alertas_importantes.map(a => `- ${a}`).join('\n')}

---

## 📈 PRÓXIMOS PASSOS

1. **Escolha o Produto #1** do Top 3
2. **Crie um MVP em 7 dias** seguindo a estrutura sugerida
3. **Invista o mínimo recomendado** em tráfego pago
4. **Valide com audiência real** antes de escalar
5. **Ajuste baseado em feedback** e replique para produtos #2 e #3

---

## 💼 CÁLCULO DE INVESTIMENTO

| Item | Valor (R$) |
|------|------------|
| Criação do Produto #1 | 0 - 200 |
| Tráfego Inicial (7 dias) | ${data.produtos_gerados[0].investimento_minimo_trafego_brl} |
| Ferramentas (Landing, Email) | 0 - 100 |
| **TOTAL INICIAL** | **${data.produtos_gerados[0].investimento_minimo_trafego_brl + 100} - ${data.produtos_gerados[0].investimento_minimo_trafego_brl + 300}** |

**Retorno Esperado (30 dias):** R$ ${(data.produtos_gerados[0].investimento_minimo_trafego_brl * (data.produtos_gerados[0].roi_estimado_30dias_percent / 100)).toFixed(0)} - ${(data.produtos_gerados[0].investimento_minimo_trafego_brl * ((data.produtos_gerados[0].roi_estimado_30dias_percent + 200) / 100)).toFixed(0)}

---

**🚀 Pronto para transformar essas dores em lucro?**

_Relatório gerado automaticamente pelo YouTube Pain Analyzer Agent_
_Desenvolvido por Ana Alves - CLAUDIUM Engine_
`;
  }

  /**
   * Executa o fluxo completo de análise
   */
  async run(inputFile) {
    try {
      console.log('🎯 YOUTUBE PAIN ANALYZER AGENT');
      console.log('Desenvolvido por Ana Alves - CLAUDIUM Engine\n');
      console.log('='.repeat(50));

      // 1. Inicializar
      await this.initialize();

      // 2. Ler comentários
      const comments = await this.readComments(inputFile);

      // 3. Analisar
      const analysis = await this.analyzeComments(comments);

      // 4. Gerar relatório
      const reportFile = await this.generateReport(analysis);

      // 5. Resumo final
      console.log('\n' + '='.repeat(50));
      console.log('✅ ANÁLISE CONCLUÍDA COM SUCESSO!\n');
      console.log(`📊 Estatísticas:`);
      console.log(`   - ${analysis.dores_identificadas.length} dores identificadas`);
      console.log(`   - ${analysis.produtos_gerados.length} produtos gerados`);
      console.log(`   - Top produto: ${analysis.produtos_gerados[0].nome_produto}`);
      console.log(`   - Score potencial: ${analysis.produtos_gerados[0].score_potencial}/100`);
      console.log(`\n📄 Relatório completo: ${reportFile}`);
      console.log('\n🚀 Próximo passo: Abra o relatório e escolha o produto #1!');
      console.log('='.repeat(50) + '\n');

    } catch (error) {
      console.error('\n❌ ERRO:', error.message);
      console.error('\nPara ajuda, consulte o README.md ou verifique:');
      console.error('  - Chave de API configurada corretamente');
      console.error('  - Arquivo de comentários existe e tem o formato correto');
      console.error('  - Node.js versão 18 ou superior instalado\n');
      process.exit(1);
    }
  }
}

// ==========================================
// EXECUÇÃO PRINCIPAL
// ==========================================

async function main() {
  const args = process.argv.slice(2);
  const inputFile = args[0] || CONFIG.DEFAULT_INPUT_FILE;

  const analyzer = new YouTubePainAnalyzer();
  await analyzer.run(inputFile);
}

// Executar se for o módulo principal
if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch(console.error);
}

export default YouTubePainAnalyzer;
