interface Props {
  data: Record<string, unknown>;
}

export default function JsonLd({ data }: Props) {
  return (
    <script
      type="application/ld+json"
      // Safe: data is a static object built on the server.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
