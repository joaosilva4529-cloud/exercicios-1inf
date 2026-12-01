
const prompt = require("prompt-sync")()

// DADOS DO CLIENTE
const cliente = "Mariana Silva"
const cidade = "Fortaleza"

// DADOS DO PRODUTO
const produto = "Notebook Pro"
const categoria = "Notebook"
const preco = 3500
const quantidade = 2

// DADOS DO PAGAMENTO
const descontoPercentual = 10
const valorPago = 7000

// CÁLCULOS
const subtotal = preco * quantidade

const valorDesconto = subtotal * descontoPercentual / 100

const valorFinal = subtotal - valorDesconto

const troco = valorPago - valorFinal

// RESUMO DO PEDIDO
const resumo = `
==================================================
TECHSTORE SISTEMAS
RESUMO DO PEDIDO
==================================================

Cliente: ${cliente}
Cidade: ${cidade}

Produto: ${produto}
Categoria: ${categoria}
Quantidade: ${quantidade}
Preço unitário: R$ ${preco}

Subtotal: R$ ${subtotal}
Desconto: ${descontoPercentual}%
Valor do desconto: R$ ${valorDesconto}
Valor final: R$ ${valorFinal}

Valor pago: R$ ${valorPago}
Troco: R$ ${troco}

Obrigado pela compra!
==================================================
`

console.log(resumo)

module.exports = {
  cliente,
  cidade,
  produto,
  categoria,
  preco,
  quantidade,
  descontoPercentual,
  valorPago,
  subtotal,
  valorDesconto,
  valorFinal,
  troco,
  resumo
}
