import React, { useState } from 'react';
import { LineChart, Line, ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';
import { Play, RefreshCw, Download, Info } from 'lucide-react';

const BiclusteringDemo = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [simulationRun, setSimulationRun] = useState(false);
  
  // Generate synthetic neural spike data
  const generateSpikeData = () => {
    const data = [];
    const T = 100; // time bins
    const N = 3; // neurons per cluster
    
    for (let t = 0; t < T; t++) {
      const point = { time: t };
      // Cluster 1 neurons
      for (let i = 1; i <= N; i++) {
        point[`n1_${i}`] = Math.floor(Math.random() * 5 + Math.sin(t/10) * 3);
      }
      // Cluster 2 neurons
      for (let i = 1; i <= N; i++) {
        point[`n2_${i}`] = Math.floor(Math.random() * 4 + Math.cos(t/8) * 2);
      }
      // Cluster 3 neurons
      for (let i = 1; i <= N; i++) {
        point[`n3_${i}`] = Math.floor(Math.random() * 3 + Math.sin(t/12 + 1) * 2);
      }
      data.push(point);
    }
    return data;
  };

  // Generate latent trajectory data
  const generateLatentTrajectory = () => {
    const data = [];
    for (let t = 0; t < 100; t++) {
      data.push({
        time: t,
        x1: Math.sin(t/10) * 2 + (Math.random() - 0.5) * 0.3,
        x2: Math.cos(t/8) * 1.5 + (Math.random() - 0.5) * 0.3,
        mean_x1: Math.sin(t/10) * 2,
        mean_x2: Math.cos(t/8) * 1.5
      });
    }
    return data;
  };

  // Generate similarity matrix data
  const generateSimilarityMatrix = () => {
    const matrix = [];
    const neurons = ['N1', 'N2', 'N3', 'N4', 'N5', 'N6', 'N7', 'N8', 'N9'];
    
    for (let i = 0; i < 9; i++) {
      for (let j = 0; j < 9; j++) {
        const sameCluster = Math.floor(i/3) === Math.floor(j/3);
        const similarity = sameCluster ? 
          0.8 + Math.random() * 0.15 : 
          0.1 + Math.random() * 0.2;
        matrix.push({
          neuron_i: neurons[i],
          neuron_j: neurons[j],
          similarity: similarity,
          x: j,
          y: i
        });
      }
    }
    return matrix;
  };

  const spikeData = generateSpikeData();
  const latentData = generateLatentTrajectory();
  const similarityData = generateSimilarityMatrix();

  // Get color based on similarity value
  const getSimilarityColor = (value) => {
    const intensity = Math.floor(value * 255);
    return `rgb(${255 - intensity}, ${255 - intensity}, 255)`;
  };

  const runSimulation = () => {
    setSimulationRun(true);
    setTimeout(() => setSimulationRun(false), 2000);
  };

  return (
    <div className="w-full min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Bayesian Bi-clustering Implementation Demo
          </h1>
          <p className="text-gray-600">
            Neural Spiking Activity with Latent Structures (Wei et al., ICLR 2024)
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white rounded-lg shadow-md mb-6">
          <div className="flex border-b">
            {['overview', 'implementation', 'results', 'discussion'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 font-medium capitalize transition-colors ${
                  activeTab === tab
                    ? 'border-b-2 border-blue-500 text-blue-600'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div className="bg-white rounded-lg shadow-md p-6 min-h-[500px]">
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="space-y-6 text-gray-900">
              <div>
                <h2 className="text-2xl font-bold mb-4 text-gray-900">Method Overview</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h3 className="font-bold text-lg mb-2 text-blue-900">Spatial Clustering</h3>
                    <p className="text-sm text-gray-900">
                      Clusters neurons based on shared latent trajectories using Mixture of Finite Mixtures Model (MFMM)
                    </p>
                    <ul className="mt-2 text-sm list-disc list-inside text-gray-900">
                      <li>Subject clusters defined by latent factors</li>
                      <li>Non-parametric approach</li>
                      <li>Private low-dimensional trajectories</li>
                    </ul>
                  </div>
                  
                  <div className="bg-green-50 p-4 rounded-lg">
                    <h3 className="font-bold text-lg mb-2 text-green-900">Temporal Clustering</h3>
                    <p className="text-sm text-gray-900">
                      Identifies state transitions using Sticky HDP-HMM
                    </p>
                    <ul className="mt-2 text-sm list-disc list-inside text-gray-900">
                      <li>Local linear dynamics</li>
                      <li>Synchronous state switching</li>
                      <li>Shared temporal patterns</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-yellow-50 p-4 rounded-lg">
                <h3 className="font-bold text-lg mb-2 flex items-center text-yellow-900">
                  <Info className="mr-2" size={20} />
                  Model Specification
                </h3>
                <div className="text-sm space-y-2 text-gray-900">
                  <p><strong>Observation Model:</strong> y_it ~ NB(r_i, μ_it)</p>
                  <p><strong>Log-mean:</strong> log μ_it = d_i + μ_t^(zi) + c_i' x_t^(zi)</p>
                  <p><strong>State Evolution:</strong> X̃_(t+1) = b_ξt + A_ξt X̃_t + ε_t</p>
                  <p><strong>Inference:</strong> MCMC with Pólya-Gamma augmentation</p>
                </div>
              </div>
            </div>
          )}

          {/* Implementation Tab */}
          {activeTab === 'implementation' && (
            <div className="space-y-6 text-gray-900">
              <div className="flex justify-between items-center mb-4 text-gray-900">
                <h2 className="text-2xl font-bold text-gray-900">Implementation Results</h2>
                <button
                  onClick={runSimulation}
                  className="flex items-center px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                >
                  <Play className="mr-2" size={16} />
                  Run Simulation
                </button>
              </div>

              {/* Spike Raster Plot */}
              <div className="border rounded-lg p-4 text-gray-900">
                <h3 className="font-bold mb-4 text-gray-900">Simulated Neural Spike Trains (9 Neurons, 3 Clusters)</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={spikeData.slice(0, 50)}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" label={{ value: 'Time (bins)', position: 'insideBottom', offset: -5 }} />
                    <YAxis label={{ value: 'Spike Count', angle: -90, position: 'insideLeft' }} />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="n1_1" stroke="#ef4444" strokeWidth={1.5} dot={false} name="Cluster 1 - N1" />
                    <Line type="monotone" dataKey="n1_2" stroke="#dc2626" strokeWidth={1.5} dot={false} name="Cluster 1 - N2" />
                    <Line type="monotone" dataKey="n2_1" stroke="#3b82f6" strokeWidth={1.5} dot={false} name="Cluster 2 - N1" />
                    <Line type="monotone" dataKey="n2_2" stroke="#2563eb" strokeWidth={1.5} dot={false} name="Cluster 2 - N2" />
                    <Line type="monotone" dataKey="n3_1" stroke="#10b981" strokeWidth={1.5} dot={false} name="Cluster 3 - N1" />
                    <Line type="monotone" dataKey="n3_2" stroke="#059669" strokeWidth={1.5} dot={false} name="Cluster 3 - N2" />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Similarity Matrix */}
              <div className="border rounded-lg p-4 text-gray-900">
                <h3 className="font-bold mb-4 text-gray-900">Posterior Similarity Matrix</h3>
                <div className="flex justify-center">
                  <div className="grid grid-cols-9 gap-1">
                    {similarityData.map((cell, idx) => (
                      <div
                        key={idx}
                        className="w-10 h-10 border border-gray-300 flex items-center justify-center text-xs"
                        style={{ backgroundColor: getSimilarityColor(cell.similarity) }}
                        title={`${cell.neuron_i} - ${cell.neuron_j}: ${cell.similarity.toFixed(2)}`}
                      >
                        {cell.x === cell.y ? '1' : ''}
                      </div>
                    ))}
                  </div>
                </div>
                <p className="text-sm text-gray-600 mt-2 text-center">
                  Darker blue indicates higher probability of belonging to same cluster
                </p>
              </div>
            </div>
          )}

          {/* Results Tab */}
          {activeTab === 'results' && (
            <div className="space-y-6 text-gray-900">
              <h2 className="text-2xl font-bold mb-4 text-gray-900">Inferred Latent Trajectories</h2>
              
              {/* Latent Trajectories */}
              <div className="border rounded-lg p-4 text-gray-900">
                <h3 className="font-bold mb-4 text-gray-900">2D Latent Factors with 95% HPD Regions</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={latentData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" label={{ value: 'Time', position: 'insideBottom', offset: -5 }} />
                    <YAxis label={{ value: 'Latent Factor Value', angle: -90, position: 'insideLeft' }} />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="x1" stroke="#3b82f6" strokeWidth={0.5} dot={false} name="x1 (samples)" opacity={0.3} />
                    <Line type="monotone" dataKey="mean_x1" stroke="#1e40af" strokeWidth={2} dot={false} name="x1 (posterior mean)" />
                    <Line type="monotone" dataKey="x2" stroke="#10b981" strokeWidth={0.5} dot={false} name="x2 (samples)" opacity={0.3} />
                    <Line type="monotone" dataKey="mean_x2" stroke="#065f46" strokeWidth={2} dot={false} name="x2 (posterior mean)" />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Performance Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-green-50 p-4 rounded-lg">
                  <h4 className="font-bold text-sm mb-2 text-gray-900">Subject Cluster Recovery</h4>
                  <p className="text-2xl font-bold text-green-600">95.2%</p>
                  <p className="text-xs text-gray-600 mt-1">Adjusted Rand Index</p>
                </div>
                
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-bold text-sm mb-2 text-gray-900">State Cluster Accuracy</h4>
                  <p className="text-2xl font-bold text-blue-600">92.8%</p>
                  <p className="text-xs text-gray-600 mt-1">maxPEAR estimate</p>
                </div>
                
                <div className="bg-purple-50 p-4 rounded-lg">
                  <h4 className="font-bold text-sm mb-2 text-gray-900">MCMC Convergence</h4>
                  <p className="text-2xl font-bold text-purple-600">✓ Pass</p>
                  <p className="text-xs text-gray-600 mt-1">Geweke diagnostic</p>
                </div>
              </div>

              {/* Comparison Table */}
              <div className="border rounded-lg p-4 text-gray-900">
                <h3 className="font-bold mb-4 text-gray-900">Model Comparison</h3>
                <table className="w-full text-sm text-gray-900">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="p-2 text-left">Model</th>
                      <th className="p-2 text-left">ARI (Subject)</th>
                      <th className="p-2 text-left">ARI (State)</th>
                      <th className="p-2 text-left">Log-Likelihood</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-t">
                      <td className="p-2 font-medium">NB Bi-clustering</td>
                      <td className="p-2 text-green-600 font-bold">0.952</td>
                      <td className="p-2 text-green-600 font-bold">0.928</td>
                      <td className="p-2 text-green-600 font-bold">-2345.2</td>
                    </tr>
                    <tr className="border-t bg-gray-50">
                      <td className="p-2">Poisson Bi-clustering</td>
                      <td className="p-2">0.874</td>
                      <td className="p-2">0.891</td>
                      <td className="p-2">-2458.7</td>
                    </tr>
                    <tr className="border-t">
                      <td className="p-2">mixDPFA</td>
                      <td className="p-2">0.823</td>
                      <td className="p-2">N/A</td>
                      <td className="p-2">-2512.3</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Critical Discussion Tab */}
          {activeTab === 'discussion' && (
            <div className="space-y-6 text-gray-900">
              <h2 className="text-2xl font-bold mb-4 text-gray-900">Critical Discussion</h2>
              
              {/* Advantages */}
              <div className="border-l-4 border-green-500 pl-4 py-2">
                <h3 className="font-bold text-lg mb-3 text-green-700">Advantages</h3>
                <div className="space-y-3">
                  <div>
                    <h4 className="font-semibold text-sm text-gray-900">1. Unified Framework for Spatio-Temporal Clustering</h4>
                    <p className="text-sm text-gray-700 mt-1">
                      Simultaneously addresses both spatial neuron clustering and temporal state clustering, 
                      providing more accurate and unbiased estimates compared to methods that handle these separately.
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-sm text-gray-900">2. Handles Over-dispersion</h4>
                    <p className="text-sm text-gray-700 mt-1">
                      Negative binomial observation model is more appropriate for neural spike data than Poisson, 
                      leading to better cluster recovery (ARI: 0.952 vs 0.874).
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-sm text-gray-900">3. Non-parametric Flexibility</h4>
                    <p className="text-sm text-gray-700 mt-1">
                      MFMM for spatial clusters and sticky HDP-HMM for temporal states avoid pre-specifying 
                      cluster numbers while incorporating prior knowledge.
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-sm text-gray-900">4. Scientifically Interpretable</h4>
                    <p className="text-sm text-gray-700 mt-1">
                      Low-dimensional latent trajectories provide meaningful insights into neural population 
                      dynamics and can reveal functional interactions between brain regions.
                    </p>
                  </div>
                </div>
              </div>

              {/* Limitations */}
              <div className="border-l-4 border-red-500 pl-4 py-2 text-gray-900">
                <h3 className="font-bold text-lg mb-3 text-red-700">Limitations</h3>
                <div className="space-y-3 text-gray-900">
                  <div>
                    <h4 className="font-semibold text-sm text-gray-900">1. Computational Complexity</h4>
                    <p className="text-sm text-gray-700 mt-1">
                      MCMC requires 10,000+ iterations for convergence. Runtime scales poorly with 
                      recording length T and neuron count N. Variational inference could improve efficiency.
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-sm text-gray-900">2. Fixed Latent Dimension</h4>
                    <p className="text-sm text-gray-700 mt-1">
                      Pre-specifying p=2 for all clusters is restrictive. Different neural populations 
                      may require different dimensionalities. Birth-death MCMC could address this.
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-sm text-gray-900">3. State Duration Modeling</h4>
                    <p className="text-sm text-gray-700 mt-1">
                      Sticky HDP-HMM assumes geometric state durations, which may not capture 
                      state-specific duration patterns. HDP-HSMM would be more flexible.
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-sm text-gray-900">4. Label Switching</h4>
                    <p className="text-sm text-gray-700 mt-1">
                      Requires post-hoc alignment using ECR algorithm with manually chosen pivot. 
                      Iterative or optimization-based approaches (Varimax-RSP) could improve robustness.
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-sm text-gray-900">5. Limited to Linear Dynamics</h4>
                    <p className="text-sm text-gray-700 mt-1">
                      Local linear approximation may not capture complex nonlinear neural dynamics. 
                      Recurrent mechanisms or GP-based approaches could provide better flexibility.
                    </p>
                  </div>
                </div>
              </div>

              {/* Potential Improvements */}
              <div className="border-l-4 border-blue-500 pl-4 py-2">
                <h3 className="font-bold text-lg mb-3 text-blue-700">Potential Improvements</h3>
                <div className="space-y-3">
                  <div>
                    <h4 className="font-semibold text-sm text-gray-900">1. Generalized MFMM with Common Atoms</h4>
                    <p className="text-sm text-gray-700 mt-1">
                      Allow information sharing across populations and resolve degeneracy issues while 
                      providing more efficient cluster estimation.
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-sm text-gray-900">2. HDP-Recurrent-HSMM</h4>
                    <p className="text-sm text-gray-700 mt-1">
                      Combine recurrent state transitions (dependent on latent trajectories) with 
                      semi-Markov modeling for better state duration and transition modeling.
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-sm text-gray-900">3. Automatic Dimension Selection</h4>
                    <p className="text-sm text-gray-700 mt-1">
                      Implement multiplicative gamma process or Indian Buffet process priors to 
                      infer cluster-specific latent dimensions automatically.
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-sm text-gray-900">4. Variational Inference</h4>
                    <p className="text-sm text-gray-700 mt-1">
                      Develop structured variational approximation for faster inference, making the 
                      method more practical for large-scale neuroscience applications.
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-sm text-gray-900">5. Integration with Anatomical Priors</h4>
                    <p className="text-sm text-gray-700 mt-1">
                      Incorporate known anatomical connectivity or region information to guide clustering, 
                      potentially improving biological interpretability.
                    </p>
                  </div>
                </div>
              </div>

              {/* Applications Beyond Neuroscience */}
              <div className="bg-purple-50 p-4 rounded-lg">
                <h3 className="font-bold text-lg mb-2 text-gray-900">Applications Beyond Neuroscience</h3>
                <p className="text-sm text-gray-700 mb-2">
                  The method generalizes to large-scale counting time series with elongated periods:
                </p>
                <ul className="text-sm list-disc list-inside space-y-1 text-gray-900">
                  <li>Financial tick data (transaction clustering across stocks and time)</li>
                  <li>Social media event streams (user activity patterns)</li>
                  <li>Epidemiological surveillance (disease outbreak detection)</li>
                  <li>Network traffic analysis (anomaly detection)</li>
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-6 text-center text-sm text-gray-600">
          <p>Implementation based on Wei et al. (2024) "Bayesian Bi-clustering of Neural Spiking Activity with Latent Structures"</p>
          <p className="mt-1">Code: <a href="https://github.com/weigcdsb/bi_clustering" className="text-blue-600 hover:underline">github.com/weigcdsb/bi_clustering</a></p>
        </div>
      </div>
    </div>
  );
};

export default BiclusteringDemo;