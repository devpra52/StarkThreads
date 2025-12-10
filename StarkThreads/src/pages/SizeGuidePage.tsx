const SizeGuidePage = () => (
  <div className="page">
    <h1>Size Guide</h1>
    <p>Measure around the fullest part of your chest, waist, and hips. Use the chart below to find your best fit.</p>
    <table className="size-table">
      <thead>
        <tr>
          <th>Size</th>
          <th>Chest (inches)</th>
          <th>Waist (inches)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>S</td>
          <td>36-38</td>
          <td>30-31</td>
        </tr>
        <tr>
          <td>M</td>
          <td>39-40</td>
          <td>32-33</td>
        </tr>
        <tr>
          <td>L</td>
          <td>41-42</td>
          <td>34-35</td>
        </tr>
        <tr>
          <td>XL</td>
          <td>43-45</td>
          <td>36-38</td>
        </tr>
      </tbody>
    </table>
  </div>
);

export default SizeGuidePage;

