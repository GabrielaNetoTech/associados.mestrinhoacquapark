    // Array de documentos (equivalente ao código React)
    const documents = [
      {
        name: "RG (Registro Geral)",
        description: "Foto ou PDF da frente e verso do documento.",
        icon: "fas fa-id-card",
        appliesTo: "Titular e Dependentes",
      },
      {
        name: "CPF (Cadastro de Pessoa Física)",
        description: "Foto ou PDF do documento.",
        icon: "far fa-circle",
        appliesTo: "Titular e Dependentes",
      },
      {
        name: "Comprovante de Residência",
        description: "Conta de água, luz ou telefone recente.",
        icon: "fas fa-home",
        appliesTo: "Apenas Titular",
      },
      {
        name: "Foto para Carteirinha",
        description: "Uma foto do rosto sem óculos escuros e bonés para uso na carteirinha.",
        icon: "fas fa-camera",
        appliesTo: "Titular e Dependentes",
      },
    ];

    // Função para renderizar os documentos (equivalente ao .map() do React)
    function renderDocuments() {
      const container = document.getElementById('documents-grid-container');
      
      documents.forEach(doc => {
        const cardElement = document.createElement('div');
        cardElement.className = 'document-card';
        
        cardElement.innerHTML = `
          <div class="document-icon">
            <i class="${doc.icon}"></i>
          </div>
          <div class="document-content">
            <h3>${doc.name}</h3>
            <p class="description">${doc.description}</p>
            <p class="applies-to">Aplica-se a: ${doc.appliesTo}</p>
          </div>
        `;
        
        container.appendChild(cardElement);
      });
    }

    // Renderizar os documentos quando a página carregar
    document.addEventListener('DOMContentLoaded', renderDocuments);