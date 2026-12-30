# IdeoSpark contact test

Upload this folder's contents to the root of a GitHub repository. Import it into Vercel as Other, with no build command and the repository root as the output. No dependencies are needed. GitHub Pages ignores vercel.json.

Use the public Vercel production homepage URL in your QR code. Test it in a private browser window first. Scan on Android and iPhone, tap Save Contact, open the downloaded VCF if needed, and confirm the name, phone, email, company, title and website before saving. The browser and phone determine which prompts appear.

Edit both index.html and Intekhab.vcf when changing details. Keep the VCF in UTF-8 with CRLF line endings. Keep vercel.json in sync if you rename the file. The details are public to anyone with the URL.
