import JSBarcode from 'jsbarcode';
import { useMemo } from 'react';
import { SvgXml } from 'react-native-svg';
import { DOMImplementation, XMLSerializer } from 'xmldom';

import { useTheme } from '../../hooks/useTheme';

interface BarcodeProps {
  content: string;
  format: string;
}

export default function Barcode({ content, format }: BarcodeProps) {
  const { theme } = useTheme();

  const svgText = useMemo(() => {
    const document = new DOMImplementation().createDocument(null, 'html');
    const svgNode = document.createElementNS(null, 'svg');

    JSBarcode(svgNode, content, {
      xmlDocument: document,
      format,
      displayValue: false,
      lineColor: theme.color.black
    });
    // Removing some attributes are not well supported by react-native-svg
    svgNode.removeAttribute('style');

    return new XMLSerializer().serializeToString(svgNode);
  }, [content, format, theme.color.black]);

  return <SvgXml xml={svgText} />;
}
