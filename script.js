document.getElementById('fileInput').addEventListener('change', handleFile);

async function handleFile(event) {
    const file = event.target.files[0];
        if (!file) return;

            const text = await file.text();
                const data = JSON.parse(text);
                    const bandsData = await fetch('bands.json').then(res => res.json());

                        let output = '';

                            data.cells.forEach(cell => {
                                    const bandInfo = bandsData.find(b => cell.earfcn >= b.min && cell.earfcn <= b.max);
                                            output += `Cell ID: ${cell.id}\nEARFCN: ${cell.earfcn}
                                            Band: ${bandInfo ? bandInfo.band : 'Unknown'}

                                            `;
                                                });

                                                    document.getElementById('output').textContent = output;
                                                    }
                                                    