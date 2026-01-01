import jsPDF from 'jspdf';
import 'jspdf-autotable';

export const exportProjectToPDF = (projectData) => {
  const { projectName, items, totals } = projectData;

  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.width;

  // Header
  doc.setFillColor(249, 115, 22); // Orange
  doc.rect(0, 0, pageWidth, 40, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(24);
  doc.setFont(undefined, 'bold');
  doc.text('BuildTrack', 14, 20);

  doc.setFontSize(12);
  doc.setFont(undefined, 'normal');
  doc.text('Construction Cost Estimate', 14, 30);

  // Project Name
  doc.setTextColor(0, 0, 0);
  doc.setFontSize(18);
  doc.setFont(undefined, 'bold');
  doc.text(projectName, 14, 55);

  doc.setFontSize(10);
  doc.setFont(undefined, 'normal');
  doc.setTextColor(100, 100, 100);
  doc.text(`Generated on ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()}`, 14, 62);

  // Materials Table
  doc.setTextColor(0, 0, 0);
  doc.setFontSize(14);
  doc.setFont(undefined, 'bold');
  doc.text('Project Materials', 14, 75);

  const materialsData = items.map(item => [
    item.materialName,
    `${item.quantity} ${item.unit}s`,
    `N$${item.bestSupplier.unitPrice.toFixed(2)}`,
    item.bestSupplier.supplierName,
    `N$${item.bestSupplier.totalCost.toFixed(2)}`
  ]);

  doc.autoTable({
    startY: 80,
    head: [['Material', 'Quantity', 'Unit Price', 'Best Supplier', 'Total']],
    body: materialsData,
    theme: 'striped',
    headStyles: {
      fillColor: [249, 115, 22],
      fontSize: 10,
      fontStyle: 'bold'
    },
    styles: {
      fontSize: 9,
      cellPadding: 5
    },
    columnStyles: {
      2: { halign: 'right', fontStyle: 'bold' },
      4: { halign: 'right', fontStyle: 'bold', textColor: [22, 163, 74] }
    }
  });

  let finalY = doc.lastAutoTable.finalY + 10;

  // Summary Box
  doc.setFillColor(245, 245, 245);
  doc.roundedRect(14, finalY, pageWidth - 28, 35, 3, 3, 'F');

  doc.setFontSize(12);
  doc.setFont(undefined, 'bold');
  doc.setTextColor(0, 0, 0);
  doc.text('Project Summary', 20, finalY + 10);

  doc.setFontSize(10);
  doc.setFont(undefined, 'normal');
  doc.text(`Best Price (Mix & Match):`, 20, finalY + 20);
  doc.setFont(undefined, 'bold');
  doc.setTextColor(22, 163, 74);
  doc.text(`N$${totals.bestTotal.toFixed(2)}`, pageWidth - 60, finalY + 20);

  doc.setFont(undefined, 'normal');
  doc.setTextColor(0, 0, 0);
  doc.text(`Potential Savings:`, 20, finalY + 28);
  doc.setFont(undefined, 'bold');
  doc.setTextColor(249, 115, 22);
  doc.text(`N$${totals.savings.toFixed(2)}`, pageWidth - 60, finalY + 28);

  finalY += 45;

  // Supplier Comparison
  if (finalY > 240) {
    doc.addPage();
    finalY = 20;
  }

  doc.setTextColor(0, 0, 0);
  doc.setFontSize(14);
  doc.setFont(undefined, 'bold');
  doc.text('Cost by Supplier', 14, finalY);

  const supplierData = totals.supplierTotals.map(st => [
    st.supplierName,
    st.supplierLocation,
    `${st.itemsAvailable}/${items.length}`,
    `N$${st.total.toFixed(2)}`
  ]);

  doc.autoTable({
    startY: finalY + 5,
    head: [['Supplier', 'Location', 'Items Available', 'Total Cost']],
    body: supplierData,
    theme: 'striped',
    headStyles: {
      fillColor: [249, 115, 22],
      fontSize: 10,
      fontStyle: 'bold'
    },
    styles: {
      fontSize: 9,
      cellPadding: 5
    },
    columnStyles: {
      3: { halign: 'right', fontStyle: 'bold' }
    }
  });

  // Footer
  const pageCount = doc.internal.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(150, 150, 150);
    doc.setFont(undefined, 'normal');
    doc.text(
      `BuildTrack © ${new Date().getFullYear()} | Powered by Ketu Kakahala Trading Enterprises`,
      pageWidth / 2,
      doc.internal.pageSize.height - 10,
      { align: 'center' }
    );
    doc.text(
      `Page ${i} of ${pageCount}`,
      pageWidth - 20,
      doc.internal.pageSize.height - 10,
      { align: 'right' }
    );
  }

  // Save
  const fileName = `${projectName.replace(/[^a-z0-9]/gi, '_')}_${Date.now()}.pdf`;
  doc.save(fileName);
};

export const exportMaterialComparisonToPDF = (material) => {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.width;

  // Header
  doc.setFillColor(249, 115, 22);
  doc.rect(0, 0, pageWidth, 40, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(24);
  doc.setFont(undefined, 'bold');
  doc.text('BuildTrack', 14, 20);

  doc.setFontSize(12);
  doc.setFont(undefined, 'normal');
  doc.text('Material Price Comparison', 14, 30);

  // Material Name
  doc.setTextColor(0, 0, 0);
  doc.setFontSize(18);
  doc.setFont(undefined, 'bold');
  doc.text(material.name, 14, 55);

  doc.setFontSize(10);
  doc.setFont(undefined, 'normal');
  doc.setTextColor(100, 100, 100);
  doc.text(`${material.description} | Per ${material.unit}`, 14, 62);
  doc.text(`Generated on ${new Date().toLocaleDateString()}`, 14, 68);

  // Price Comparison Table
  doc.setTextColor(0, 0, 0);
  doc.setFontSize(14);
  doc.setFont(undefined, 'bold');
  doc.text('Price Comparison', 14, 80);

  const sortedPrices = [...material.prices].sort((a, b) => a.price - b.price);
  const bestPrice = sortedPrices[0];

  const priceData = sortedPrices.map((price, index) => {
    const diff = price.price - bestPrice.price;
    const percentDiff = ((diff / bestPrice.price) * 100).toFixed(1);

    return [
      index === 0 ? '⭐ ' + price.supplier.name : price.supplier.name,
      price.supplier.location,
      `N$${price.price.toFixed(2)}`,
      index === 0 ? 'BEST' : `+N$${diff.toFixed(2)} (+${percentDiff}%)`,
      new Date(price.updated).toLocaleDateString()
    ];
  });

  doc.autoTable({
    startY: 85,
    head: [['Supplier', 'Location', 'Price', 'Difference', 'Updated']],
    body: priceData,
    theme: 'striped',
    headStyles: {
      fillColor: [249, 115, 22],
      fontSize: 10,
      fontStyle: 'bold'
    },
    styles: {
      fontSize: 9,
      cellPadding: 5
    },
    columnStyles: {
      2: { halign: 'right', fontStyle: 'bold' },
      3: { halign: 'right' }
    }
  });

  // Footer
  doc.setFontSize(8);
  doc.setTextColor(150, 150, 150);
  doc.text(
    `BuildTrack © ${new Date().getFullYear()} | Powered by Ketu Kakahala Trading Enterprises`,
    pageWidth / 2,
    doc.internal.pageSize.height - 10,
    { align: 'center' }
  );

  // Save
  const fileName = `${material.name.replace(/[^a-z0-9]/gi, '_')}_comparison_${Date.now()}.pdf`;
  doc.save(fileName);
};
