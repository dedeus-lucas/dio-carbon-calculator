/**
 * ui.js
 * All DOM manipulation and user interface updates
 * Handles reading inputs, rendering results, and showing/hiding sections
 */

const UI = {
  /**
   * Reads and validates user input from the form
   * Defensively handles missing or invalid DOM elements
   * @returns {Object} Object with origin, destination, distance, and transportMode
   */
  getFormInput: function () {
    try {
      const originInput = document.getElementById("origin");
      const destinationInput = document.getElementById("destination");
      const distanceInput = document.getElementById("distance");
      const transportRadio = document.querySelector(
        'input[name="transport"]:checked'
      );
      const manualDistanceCheckbox = document.getElementById("manual-distance");

      // Defensive checks for element existence
      if (!originInput || !destinationInput || !distanceInput) {
        console.error("Critical form elements not found in DOM");
        return {
          origin: "",
          destination: "",
          distance: null,
          transportMode: CONFIG.defaults.transportMode,
          useManualDistance: false,
        };
      }

      const origin = originInput.value.trim();
      const destination = destinationInput.value.trim();
      const distanceValue = distanceInput.value.trim();
      const distance = distanceValue === "" ? null : parseFloat(distanceValue);
      const transportMode = transportRadio
        ? transportRadio.value
        : CONFIG.defaults.transportMode;
      const useManualDistance = manualDistanceCheckbox
        ? manualDistanceCheckbox.checked
        : false;

      return {
        origin,
        destination,
        distance,
        transportMode,
        useManualDistance,
      };
    } catch (error) {
      console.error("Error reading form input:", error);
      return {
        origin: "",
        destination: "",
        distance: null,
        transportMode: CONFIG.defaults.transportMode,
        useManualDistance: false,
      };
    }
  },

  /**
   * Updates the distance input field with visual feedback
   * Defensively handles missing elements
   * @param {number|null} distance - Distance in kilometers, or null if not found
   */
  setDistance: function (distance) {
    const distanceInput = document.getElementById("distance");
    if (!distanceInput) return;

    if (distance !== null && !isNaN(distance) && distance > 0) {
      distanceInput.value = distance;
      distanceInput.classList.remove("form__input--error");
      distanceInput.classList.add("form__input--success");
    } else {
      distanceInput.value = "";
      distanceInput.classList.remove("form__input--success");
      distanceInput.classList.add("form__input--error");
    }
  },

  /**
   * Enables or disables the manual distance input
   * @param {boolean} enabled - Whether to enable manual input
   */
  setManualDistanceMode: function (enabled) {
    const distanceInput = document.getElementById("distance");
    distanceInput.readOnly = !enabled;
    if (!enabled) {
      distanceInput.value = "";
    } else {
      distanceInput.focus();
    }
  },

  /**
   * Shows or hides a section by ID
   * @param {string} sectionId - ID of the section element
   * @param {boolean} show - Whether to show or hide
   */
  toggleSection: function (sectionId, show) {
    const section = document.getElementById(sectionId);
    if (!section) return;

    if (show) {
      section.classList.remove("hidden");
    } else {
      section.classList.add("hidden");
    }
  },

  /**
   * Formats a number with specified decimal places
   * @param {number} num - Number to format
   * @param {number} decimals - Number of decimal places
   * @returns {string} Formatted number string
   */
  formatNumber: function (num, decimals = 2) {
    if (typeof num !== "number" || isNaN(num)) {
      return "0";
    }
    return num.toLocaleString("pt-BR", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
  },

  /**
   * Renders the main results section with formatted data
   * @param {Object} data - Results data with emissions and details
   */
  renderResults: function (data) {
    const resultsContent = document.getElementById("results-content");
    if (!resultsContent) return;

    try {
      const tons = Calculator.kgToTons(data.emissionsKg);
      const miles = Calculator.kmToMiles(data.distanceKm);
      const distance = this.formatNumber(data.distanceKm, 1);
      const emissions = this.formatNumber(data.emissionsKg, 2);
      const tonsFormatted = this.formatNumber(tons, 4);
      const milesFormatted = this.formatNumber(miles, 1);

      resultsContent.innerHTML = `
        <div class="results results--success">
          <h3 class="results__title">✅ Resultado da Emissão de CO₂</h3>
          
          <div class="results__item">
            <span class="results__label">Trajeto:</span>
            <span class="results__value">${this.escapeHtml(data.origin)} → ${this.escapeHtml(data.destination)}</span>
          </div>
          
          <div class="results__item">
            <span class="results__label">Distância:</span>
            <span class="results__value">${distance} km (${milesFormatted} mi)</span>
          </div>
          
          <div class="results__item">
            <span class="results__label">Modo de transporte:</span>
            <span class="results__value">${CONFIG.transportModes[data.transportMode].icon} ${CONFIG.transportModes[data.transportMode].label}</span>
          </div>
          
          <div class="results__emission">
            <span class="results__label">Emissão Total de CO₂:</span>
            <span class="results__emission-value">${emissions} kg CO₂</span>
            <span class="results__emission-tons">(${tonsFormatted} t)</span>
          </div>
        </div>
      `;

      this.toggleSection("results", true);
    } catch (error) {
      console.error("Error rendering results:", error);
      this.showError("Erro ao renderizar resultados.", "error");
    }
  },

  /**
   * Renders the comparison section showing emissions across all transport modes
   * With formatted values and visual indicators
   * @param {number} distanceKm - Distance for comparison
   * @param {Object} comparison - Comparison object from Calculator
   */
  renderComparison: function (distanceKm, comparison) {
    const comparisonContent = document.getElementById("comparison-content");
    if (!comparisonContent) return;

    try {
      const distanceFormatted = this.formatNumber(distanceKm, 1);
      let comparisonHTML = `
        <div class="comparison">
          <h3 class="comparison__title">📊 Comparação entre Modos de Transporte</h3>
          <p class="comparison__subtitle">Emissões para ${distanceFormatted} km</p>
          <div class="comparison__list">
      `;

      // Find max emissions for percentage calculation
      const maxEmissions = Math.max(...Object.values(comparison));

      Object.keys(comparison).forEach((mode) => {
        const emissions = comparison[mode];
        const label = CONFIG.transportModes[mode].label;
        const icon = CONFIG.transportModes[mode].icon;
        const tons = Calculator.kgToTons(emissions);
        const percentage = (
          (emissions / maxEmissions) *
          100
        ).toFixed(1);
        const emissionsFormatted = this.formatNumber(emissions, 2);
        const tonsFormatted = this.formatNumber(tons, 4);

        comparisonHTML += `
          <div class="comparison__item">
            <div class="comparison__mode">
              <span class="comparison__icon">${icon}</span>
              <span class="comparison__label">${label}</span>
            </div>
            <div class="comparison__details">
              <span class="comparison__emission">${emissionsFormatted} kg (${tonsFormatted} t)</span>
              <div class="comparison__bar">
                <div class="comparison__bar-fill" style="width: ${percentage}%"></div>
              </div>
            </div>
          </div>
        `;
      });

      comparisonHTML += `
          </div>
        </div>
      `;

      comparisonContent.innerHTML = comparisonHTML;
      this.toggleSection("comparison", true);
    } catch (error) {
      console.error("Error rendering comparison:", error);
      this.showError("Erro ao renderizar comparação.", "error");
    }
  },

  /**
   * Renders the carbon credits section with offset information
   * Includes formatted values and helpful context
   * @param {number} emissionsKg - Emissions in kilograms
   */
  renderCarbonCredits: function (emissionsKg) {
    const creditsContent = document.getElementById("carbon-credits-content");
    if (!creditsContent) return;

    try {
      const offset = Calculator.calculateCarbonOffset(emissionsKg);
      const emissionsFormatted = this.formatNumber(offset.emissionsKg, 2);
      const tonsFormatted = this.formatNumber(offset.emissionsTons, 4);

      creditsContent.innerHTML = `
        <div class="credits credits--info">
          <h3 class="credits__title">🌱 Compensação de Carbono</h3>
          
          <div class="credits__item">
            <span class="credits__label">Emissão de CO₂:</span>
            <span class="credits__value">${emissionsFormatted} kg (${tonsFormatted} t)</span>
          </div>
          
          <div class="credits__item">
            <span class="credits__label">Árvores necessárias para compensar:</span>
            <span class="credits__value credits__value--highlight">${offset.treesEquivalent} árvores 🌳</span>
          </div>
          
          <p class="credits__note">
            <strong>Nota:</strong> Estimativa baseada em 1 árvore absorvendo aproximadamente 20 kg de CO₂ por ano de crescimento. Dados de compensação podem variar conforme a espécie de árvore e condições climáticas.
          </p>
        </div>
      `;

      this.toggleSection("carbon-credits", true);
    } catch (error) {
      console.error("Error rendering carbon credits:", error);
      this.showError("Erro ao renderizar compensação de carbono.", "error");
    }
  },

  /**
   * Displays an error, warning, or success message to the user
   * States visual feedback and clears previous results
   * @param {string} message - Message to display
   * @param {string} type - Message type: 'error', 'warning', or 'success'
   */
  showError: function (message, type = "error") {
    const resultsContent = document.getElementById("results-content");
    if (!resultsContent) return;

    // Validate type
    const validTypes = ["error", "warning", "success"];
    if (!validTypes.includes(type)) {
      type = "error";
    }

    const iconMap = {
      error: "❌",
      warning: "⚠️",
      success: "✅",
    };

    const icon = iconMap[type];
    const sanitizedMessage = this.escapeHtml(message);

    resultsContent.innerHTML = `
      <div class="alert alert--${type}">
        <h3 class="alert__title">${icon} ${this.getAlertTitle(type)}</h3>
        <p class="alert__message">${sanitizedMessage}</p>
      </div>
    `;

    this.toggleSection("results", true);
    this.toggleSection("comparison", false);
    this.toggleSection("carbon-credits", false);
  },

  /**
   * Gets appropriate title for alert based on type
   * @param {string} type - Alert type
   * @returns {string} Title text
   */
  getAlertTitle: function (type) {
    const titles = {
      error: "Erro",
      warning: "Atenção",
      success: "Sucesso",
    };
    return titles[type] || "Mensagem";
  },

  /**
   * Escapes HTML special characters to prevent XSS
   * @param {string} text - Text to escape
   * @returns {string} Escaped text
   */
  escapeHtml: function (text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  },

  /**
   * Clears all results sections
   */
  clearResults: function () {
    this.toggleSection("results", false);
    this.toggleSection("comparison", false);
    this.toggleSection("carbon-credits", false);
  },
};
