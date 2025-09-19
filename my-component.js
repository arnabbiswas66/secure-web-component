class MyComponent extends HTMLElement {
  constructor() {
    super();
    
    // Create shadow DOM
    const shadow = this.attachShadow({ mode: 'open' });
    
    // Add some content and styling
    shadow.innerHTML = `
      <style>
        :host {
          display: block;
          border: 2px solid #333;
          padding: 20px;
          margin: 20px;
          border-radius: 8px;
          font-family: Arial, sans-serif;
        }
        button {
          background-color: #007bff;
          color: white;
          border: none;
          padding: 10px 20px;
          border-radius: 4px;
          cursor: pointer;
          margin: 5px;
        }
        button:hover {
          background-color: #0056b3;
        }
        .status {
          margin-top: 10px;
          padding: 10px;
          background-color: #f0f0f0;
          border-radius: 4px;
        }
      </style>
      <div>
        <h3>Web Component</h3>
        <button id="sendData">Send Sensitive Data (No Bubbling)</button>
        <button id="sendBubbling">Send Normal Data (With Bubbling)</button>
        <div class="status" id="status">Click a button to send data to parent</div>
      </div>
    `;
    
    // Get references to elements
    this.statusEl = shadow.getElementById('status');
    const sendDataBtn = shadow.getElementById('sendData');
    const sendBubblingBtn = shadow.getElementById('sendBubbling');
    
    // Add click handlers
    sendDataBtn.addEventListener('click', () => {
      this.sendSensitiveData();
      //this.sendViaCallback();
    });
    
    sendBubblingBtn.addEventListener('click', () => {
      this.sendNormalData();
      //this.sendViaCallback();
    });
  }
  
  sendSensitiveData() {
    const sensitiveData = {
      timestamp: new Date().toISOString(),
      userId: 'user-12345',
      apiKey: 'secret-key-xyz',
      message: 'This is sensitive data with bubbles: false'
    };
    
    // Dispatch event with bubbles: false (default)
    this.dispatchEvent(new CustomEvent('sensitive-data', {
      detail: sensitiveData,
      bubbles: false  // Explicitly setting to false (though it's the default)
    }));
    
    this.statusEl.textContent = 'Sent sensitive data (bubbles: false)';
  }
  
  sendNormalData() {
    const normalData = {
      timestamp: new Date().toISOString(),
      message: 'This is normal data with bubbles: true'
    };
    
    // Dispatch event with bubbles: true
    this.dispatchEvent(new CustomEvent('normal-data', {
      detail: normalData,
      bubbles: true
    }));
    
    this.statusEl.textContent = 'Sent normal data (bubbles: true)';
  }
  
  // Method to set a secure callback (alternative to events)
  setSecureCallback(callback) {
    this._secureCallback = callback;
  }
  
  sendViaCallback() {
    if (this._secureCallback) {
      this._secureCallback({
        timestamp: new Date().toISOString(),
        message: 'Data sent via direct callback'
      });
    }
  }
}

// Register the custom element
customElements.define('my-component', MyComponent);