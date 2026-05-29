import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

function BackendTest() {
  const [testResult, setTestResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [backendUrl, setBackendUrl] = useState('http://localhost:8080');

  const testEndpoints = async () => {
    setLoading(true);
    const results = [];
    
    // Test different possible endpoints
    const endpoints = [
      { url: `${backendUrl}/api/rooms`, name: 'GET /api/rooms' },
      { url: `${backendUrl}/api/rooms/available`, name: 'GET /api/rooms/available' },
      { url: `${backendUrl}/test`, name: 'GET /test' },
      { url: `${backendUrl}/api/test`, name: 'GET /api/test' },
      { url: `${backendUrl}/`, name: 'GET /' },
    ];
    
    for (const endpoint of endpoints) {
      try {
        console.log(`Testing: ${endpoint.url}`);
        const response = await axios.get(endpoint.url, { timeout: 5000 });
        results.push({
          name: endpoint.name,
          url: endpoint.url,
          success: true,
          status: response.status,
          data: response.data
        });
        console.log(`✅ ${endpoint.name} - Success`);
      } catch (error) {
        console.error(`❌ ${endpoint.name} - Failed:`, error.message);
        results.push({
          name: endpoint.name,
          url: endpoint.url,
          success: false,
          error: error.message,
          code: error.code,
          status: error.response?.status
        });
      }
    }
    
    setTestResult(results);
    setLoading(false);
    
    // Show summary toast
    const successCount = results.filter(r => r.success).length;
    if (successCount > 0) {
      toast.success(`Connected! ${successCount}/${results.length} endpoints working`);
    } else {
      toast.error('No endpoints reachable. Check if backend is running.');
    }
  };

  const checkBackendStatus = async () => {
    setLoading(true);
    try {
      // First, check if backend is reachable at all
      const response = await axios.get(backendUrl, { timeout: 3000 });
      console.log('Backend reachable:', response.status);
      toast.info(`Backend server is reachable (Status: ${response.status})`);
    } catch (error) {
      console.error('Backend not reachable:', error.message);
      toast.error(`Backend not reachable at ${backendUrl}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h2>🔌 Backend Connection Diagnostic</h2>
      
      <div style={{ marginBottom: '20px', padding: '15px', background: '#f5f5f5', borderRadius: '5px' }}>
        <label style={{ display: 'block', marginBottom: '10px' }}>
          <strong>Backend URL:</strong>
        </label>
        <input
          type="text"
          value={backendUrl}
          onChange={(e) => setBackendUrl(e.target.value)}
          style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
          placeholder="http://localhost:8080"
        />
        <button 
          onClick={checkBackendStatus}
          disabled={loading}
          style={{ marginRight: '10px', padding: '8px 16px' }}
        >
          Check Server Status
        </button>
        <button 
          onClick={testEndpoints}
          disabled={loading}
          style={{ padding: '8px 16px', background: '#007bff', color: 'white', border: 'none' }}
        >
          {loading ? 'Testing...' : 'Run Full Diagnostic'}
        </button>
      </div>

      {testResult && (
        <div>
          <h3>Diagnostic Results:</h3>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#333', color: 'white' }}>
                <th style={{ padding: '10px', textAlign: 'left' }}>Endpoint</th>
                <th style={{ padding: '10px', textAlign: 'left' }}>Status</th>
                <th style={{ padding: '10px', textAlign: 'left' }}>Details</th>
              </tr>
            </thead>
            <tbody>
              {testResult.map((result, index) => (
                <tr key={index} style={{ borderBottom: '1px solid #ddd' }}>
                  <td style={{ padding: '10px' }}>
                    <code>{result.name}</code><br/>
                    <small>{result.url}</small>
                  </td>
                  <td style={{ padding: '10px' }}>
                    {result.success ? (
                      <span style={{ color: 'green' }}>✅ {result.status}</span>
                    ) : (
                      <span style={{ color: 'red' }}>❌ Failed</span>
                    )}
                  </td>
                  <td style={{ padding: '10px' }}>
                    {result.success ? (
                      <details>
                        <summary>View Response</summary>
                        <pre style={{ background: '#f0f0f0', padding: '5px', fontSize: '12px' }}>
                          {JSON.stringify(result.data, null, 2)}
                        </pre>
                      </details>
                    ) : (
                      <span style={{ color: 'red', fontSize: '12px' }}>
                        Error: {result.error}<br/>
                        {result.code && `Code: ${result.code}`}<br/>
                        {result.status && `HTTP: ${result.status}`}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div style={{ marginTop: '20px', padding: '15px', background: '#fff3cd', borderRadius: '5px' }}>
        <h4>🔧 Troubleshooting Steps:</h4>
        <ol>
          <li>✅ Is backend running in IntelliJ? Look for "Started Application" in console</li>
          <li>✅ Check port: Your application.yml shows port 8080</li>
          <li>✅ Test manually: Open browser to <code>http://localhost:8080/api/rooms</code></li>
          <li>✅ Check CORS: Ensure WebConfig.java allows http://localhost:3000</li>
          <li>✅ Check database: MySQL must be running with rp_resort_db</li>
          <li>✅ Check firewall: Allow incoming connections on port 8080</li>
        </ol>
      </div>
    </div>
  );
}

export default BackendTest;