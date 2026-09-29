export interface Faq {
  q: string;
  a: string;
}

export interface ToolSection {
  h: string;
  p?: readonly string[];
  steps?: readonly string[];
}

export interface ToolContent {
  sections: readonly ToolSection[];
  faqs: readonly Faq[];
}

/** Explanatory content kept from the original static site, lightly updated. */
export const TOOL_CONTENT: Record<string, ToolContent> = {
  "qr-code-generator": {
    sections: [
      { h: "What Is a QR Code?", p: ["A QR code is a two-dimensional barcode that can store information such as website addresses, text, contact details, email information and Wi-Fi connection details."] },
      { h: "How to Create a QR Code", steps: [
        "Select the type of QR code you want to create.",
        "Enter the required information.",
        "Choose the QR code size and colors if needed.",
        "Click Generate QR Code.",
        "Download the generated QR code as a PNG image.",
      ] },
      { h: "What Can You Create QR Codes For?", p: ["You can create QR codes for websites, plain text, email messages, Wi-Fi networks and digital contact information."] },
      { h: "Is This QR Code Generator Free?", p: ["Yes. The QR code generator is available as a free online tool and does not require an account."] },
    ],
    faqs: [
      { q: "Is the QR code generator free?", a: "Yes. You can create QR codes for free without creating an account." },
      { q: "Can I create a QR code for a website?", a: "Yes. Select Website URL and enter the address you want the QR code to contain." },
      { q: "Can I create a Wi-Fi QR code?", a: "Yes. Select Wi-Fi and enter your network name, password and security type." },
      { q: "Can I create a contact QR code?", a: "Yes. The vCard option can store contact information such as name, phone, email and website." },
      { q: "Can I download the QR code?", a: "Yes. After generating the QR code, you can download it as a PNG image." },
    ],
  },
  "json-to-excel": {
    sections: [
      { h: "What Is a JSON to Excel Converter?", p: [
        "JSON is a common data format used by websites, APIs and software applications. Excel spreadsheets are useful for viewing, organizing and analyzing structured data.",
        "A JSON to Excel converter transforms compatible JSON data into rows and columns that can be opened in Microsoft Excel and other spreadsheet programs.",
      ] },
      { h: "How to Convert JSON to Excel", steps: [
        "Paste valid JSON into the input box.",
        "Click the Validate JSON button.",
        "Check the data preview.",
        "Click Convert to Excel.",
        "Download the generated XLSX file.",
      ] },
      { h: "Supported JSON Data", p: [
        "The converter is designed primarily for structured JSON objects and arrays of objects. Flat JSON data generally produces the cleanest Excel table.",
        "Nested objects are flattened into dotted column names (for example address.city). Arrays inside a record are joined into a single cell.",
      ] },
      { h: "Is This JSON Converter Free?", p: ["Yes. The JSON to Excel converter is provided as a free online utility and does not require an account."] },
    ],
    faqs: [
      { q: "Can I convert JSON to XLSX?", a: "Yes. Compatible JSON data can be converted into an XLSX Excel spreadsheet." },
      { q: "Do I need Microsoft Excel?", a: "No. You only need a compatible application such as Microsoft Excel, LibreOffice Calc or another spreadsheet program to open the downloaded XLSX file." },
      { q: "Is my JSON uploaded to a server?", a: "No. The converter processes JSON directly in your browser. Your data is not uploaded." },
      { q: "Can nested JSON be converted?", a: "Yes. Nested objects are flattened into dotted columns and arrays are joined into one cell. Very deep structures may still need manual restructuring." },
    ],
  },
  "pdf-watermark-remover": {
    sections: [
      { h: "What Is a PDF Watermark Remover?", p: [
        "A PDF watermark remover helps remove supported watermark elements from PDF documents. Watermarks may be added for identification, branding, protection or other purposes.",
        "This is a simple browser-based utility for working with supported PDF watermark elements. It does not require an account.",
      ] },
      { h: "How to Remove a Watermark from a PDF", steps: [
        "Select your PDF file.",
        "Choose whether to also clear the document metadata.",
        "Click the Remove Watermark button.",
        "Wait for the PDF to finish processing.",
        "Download the resulting PDF file.",
      ] },
      { h: "Important Limitations", p: [
        "PDF files can contain different types of watermarks. Some watermarks are stored as PDF annotations or separate objects, while others may be permanently embedded into page content or scanned images.",
        "This browser-based tool cannot guarantee removal of every type of watermark. Results depend on how the watermark was created and stored inside the PDF. Only use it on files you own or have permission to edit.",
      ] },
      { h: "Is This PDF Tool Free?", p: ["Yes. The PDF tool is provided as a free online utility. No account is required."] },
    ],
    faqs: [
      { q: "Is this PDF watermark remover free?", a: "Yes. The tool is available as a free online utility and does not require an account." },
      { q: "Are my PDF files uploaded?", a: "No. The PDF is processed in your browser and is not uploaded to a server." },
      { q: "Can every PDF watermark be removed?", a: "No. Some embedded or scanned watermarks cannot be removed with a browser-based tool." },
      { q: "Do I need to install software?", a: "No. You can use the tool from a modern web browser without installing anything." },
    ],
  },
};
