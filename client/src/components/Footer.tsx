import { ExternalLink } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t bg-muted/50 py-8 md:py-12 mt-16">
      <div className="container px-4 md:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <div className="space-y-3">
            <h3 className="text-lg font-semibold">About PARADISEC</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              The Pacific and Regional Archive for Digital Sources in Endangered Cultures (PARADISEC) 
              is a digital archive of endangered languages and cultures from the Pacific region and beyond.
            </p>
            <a
              href="https://www.paradisec.org.au"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
              data-testid="link-paradisec-website"
            >
              Visit PARADISEC Website
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          <div className="space-y-3">
            <h3 className="text-lg font-semibold">GA3 Collection</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              This application uses data from the GA3 collection. All materials are used in accordance 
              with PARADISEC's terms of use and attribution requirements.
            </p>
            <a
              href="https://catalog.paradisec.org.au/collections/GA3"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
              data-testid="link-ga3-collection"
            >
              View GA3 Collection
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          <div className="space-y-3">
            <h3 className="text-lg font-semibold">Terms & Attribution</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              All linguistic materials are © their respective collectors and communities. 
              This educational tool is designed to make language learning more accessible.
            </p>
            <div className="flex flex-col gap-2">
              <a
                href="https://catalog.paradisec.org.au/apidoc"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                data-testid="link-api-docs"
              >
                API Documentation
                <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href="https://www.paradisec.org.au/about/terms-of-use/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                data-testid="link-terms"
              >
                Terms of Use
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>
            Built with respect for endangered languages and cultures. 
            Data sourced from{' '}
            <a
              href="https://catalog.paradisec.org.au"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary hover:underline"
            >
              PARADISEC
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
