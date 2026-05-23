export interface Tool {
  id: string;
  name: string;
  slug: string;
  category: 'finance' | 'business' | 'writing' | 'ai' | 'utility' | 'tax';
  iconName: string;
  shortDescription: string;
  description: string;
  keywords: string[];
  popular: boolean;
  isAI: boolean;
}

export const toolsData: Tool[] = [
  {
    id: 'gst-calculator',
    name: 'GST Calculator India',
    slug: 'gst-calculator',
    category: 'tax',
    iconName: 'Receipt',
    shortDescription: 'Calculate GST (Goods and Services Tax) instantly for any HSN or SAC code.',
    description: `The GST Calculator by Om Shree Sales Corporation is a specialized tool designed for Indian entrepreneurs, accountants, and retail business owners. It simplifies the complex process of calculating Goods and Services Tax (GST) by allowing users to toggle between inclusive and exclusive GST rates.

Why it's useful for Indian businesses: In India, GST compliance is mandatory for most commercial activities. Managing different tax slabs (5%, 12%, 18%, 28%) can be prone to manual calculation errors. This tool ensures your tax invoices are always accurate, helping you maintain perfect records for GST filings.

How to use it:
1. Enter the base amount of the product or service.
2. Select the applicable GST percentage from the dropdown menu (5%, 12%, 18%, or 28%).
3. Choose whether the amount is GST Inclusive or GST Exclusive.
4. View the instant breakdown of SGST, CGST, and IGST components along with the final total.

Key features:
- Support for all current Indian GST tax slabs.
- Instant breakdown into State (SGST) and Central (CGST) components.
- Option to calculate reverse GST for inclusive amounts.
- Mobile-friendly interface for on-the-go calculations.

Who should use it: Small to medium business owners (SMEs) and freelancers who frequently deal with B2B invoices and need to calculate tax liability quickly. Accountants also find it helpful for verifying ledger entries.

Start ensuring your tax compliance today with Om Shree.`,
    keywords: ['GST Calculator', 'India Tax Tool', 'GST slabs', 'Inclusive GST', 'Exclusive GST', 'SGST CGST IGST', 'Business Tax India', 'Free GST tool', 'Accounting utility', 'Om Shree Sales'],
    popular: true,
    isAI: false
  },
  {
    id: 'emi-calculator',
    name: 'EMI Calculator',
    slug: 'emi-calculator',
    category: 'finance',
    iconName: 'Calculator',
    shortDescription: 'Plan your business and home loans with our detailed repayment schedule generator.',
    description: `Planning a significant business expansion or buying a new property? Our EMI Calculator provides a comprehensive view of your monthly financial commitments. It doesn't just give you a number; it provides a roadmap of your debt repayment journey.

Why it's useful for Indian businesses: Most Indian businesses rely on MSME loans or commercial credit for growth. Navigating interest rates and loan tenures is critical for cash flow management. This tool helps you understand how much of your monthly profit will go towards debt servicing.

How to use it:
1. Input the total Loan Amount you wish to borrow.
2. Enter the annual Interest Rate offered by the bank or financial institution.
3. Specify the Loan Tenure in years or months.
4. Click calculate to see your monthly EMI and the total interest payable over the tenure.

Key features:
- Dynamic calculation as you adjust sliders or input values.
- Comprehensive loan summary including total interest and total payment.
- Visual breakdown of principal vs interest components.
- Zero lag processing for immediate results.

Who should use it: Entrepreneurs looking for business loans and individuals planning home or car purchases. It is an essential tool for anyone wanting to compare different loan offers from banks.

Om Shree Sales Corporation helps you make informed financial decisions with ease.`,
    keywords: ['EMI Calculator', 'Loan Plan India', 'Business Loan EMI', 'Home Loan Calculator', 'Interest Rate Calc', 'Debt Management', 'Principal and Interest', 'Financial Planning', 'Om Shree Tools', 'Indian Bank Loan'],
    popular: true,
    isAI: false
  },
  {
    id: 'invoice-generator',
    name: 'Free Invoice Generator',
    slug: 'invoice-generator',
    category: 'business',
    iconName: 'FileText',
    shortDescription: 'Create professional PDF invoices in seconds with your company branding.',
    description: `The Free Invoice Generator by Om Shree Sales Corporation allows you to create high-quality, professional invoices without needing expensive accounting software. It is built to help you get paid faster by providing clean, clear documentation to your clients.

Why it's useful for Indian businesses: For many startups and consultants in India, building a professional image is the first step to trust. Instead of sending messy Word docs or handwritten receipts, you can send polished PDF invoices that include all mandatory fields like GST numbers and bank details.

How to use it:
1. Fill in your business details and the client's information.
2. Add line items with descriptions, quantities, and rates.
3. Configure tax rates if applicable.
4. Download the final result as a professional PDF document.

Key features:
- Custom logo upload support for brand consistency.
- Automatic calculation of totals, taxes, and balance due.
- Multiple currency support for international clients.
- Clean, minimalist design that prints perfectly on A4.

Who should use it: Freelancers, solo-preneurs, and small shop owners who need a quick way to bill clients. It is specifically optimized for those who do not have a dedicated billing system yet.

Build professional authority with every invoice you send using Om Shree's tools.`,
    keywords: ['Invoice Generator', 'Free PDF Invoice', 'Billing Tool', 'Freelance Invoice', 'Startup Billing', 'GST Invoice', 'Business Receipt', 'Professional Invoicing', 'Om Shree Sales', 'Invoice Maker'],
    popular: true,
    isAI: false
  },
  {
    id: 'profit-loss-calculator',
    name: 'Profit Loss Calculator',
    slug: 'profit-loss-calculator',
    category: 'finance',
    iconName: 'TrendingUp',
    shortDescription: 'Understand your net margins after all costs and taxes.',
    description: `Success in business is defined by the bottom line. Our Profit Loss Calculator helps you peel back the layers of your revenue to understand what is actually staying in your pocket after cost of goods, overheads, and taxes.

Why it's useful for Indian businesses: Indian retail and e-commerce markets often have low margins. Failing to account for hidden costs like shipping or payment gateway fees can lead to "profitable" businesses that are actually losing money. This tool brings clarity to your unit economics.

How to use it:
1. Enter your total Revenue or Selling Price.
2. Input the Cost of Goods Sold (COGS).
3. List your Operating Expenses (rent, electricity, salaries).
4. View your Gross Profit, Net Profit, and corresponding margins instantly.

Key features:
- Distinction between gross and net profit margins.
- Percentage-based analysis of profitability.
- Simple, intuitive interface requiring no accounting background.
- Instant validation of pricing strategies.

Who should use it: Retailers, e-commerce sellers on Amazon/Flipkart, and service providers. It is a vital tool for any business owner who wants to verify if their pricing model is sustainable.

Master your business finances with Om Shree's intelligent calculators.`,
    keywords: ['Profit Loss Calculator', 'Business Margin', 'Net Profit Calc', 'Unit Economics', 'Retail Profit', 'Ecommerce Margin', 'Pricing Strategy', 'Financial Health', 'Om Shree Sales', 'Small Business Tools'],
    popular: false,
    isAI: false
  },
  {
    id: 'roi-calculator',
    name: 'ROI Calculator',
    slug: 'roi-calculator',
    category: 'finance',
    iconName: 'PieChart',
    shortDescription: 'Calculate return on any business investment accurately.',
    description: `Investing in new machinery? Starting a marketing campaign? The Return on Investment (ROI) Calculator helps you quantify the potential or actual success of any financial outlay. It turns "gut feelings" into solid data.

Why it's useful for Indian businesses: Capital is expensive in the Indian market. Every rupee spent should contribute to the bottom line. Using this tool allows you to compare different growth opportunities and choose the one with the highest efficiency.

How to use it:
1. Enter the Amount Invested (Initial cost).
2. Enter the Amount Returned (Total gain).
3. Specify the time period of the investment (optional).
4. Review your total ROI percentage and annualized ROI.

Key features:
- Simple calculation for one-time investments.
- Annualized ROI feature for comparing long-term assets.
- Clear distinction between profit and return percentage.
- Useful for both business and personal investments like mutual funds.

Who should use it: Marketing managers wanting to track campaign success, and business owners deciding on capital expenditures. Investors also use it to track their portfolio performance.

Make every investment count with Om Shree Sales Corporation.`,
    keywords: ['ROI Calculator', 'Return on Investment', 'Marketing ROI', 'Business efficiency', 'Investment tracker', 'Profit margin', 'Capital expenditure', 'Financial analysis', 'Om Shree Tools', 'Investment metric'],
    popular: true,
    isAI: false
  },
  {
    id: 'sales-tax-calculator',
    name: 'Sales Tax Calculator',
    slug: 'sales-tax-calculator',
    category: 'tax',
    iconName: 'Receipt',
    shortDescription: 'International sales tax calculator for multi-currency transactions.',
    description: `If you are exporting from India or dealing with international clients, understanding global sales tax is vital. Our Sales Tax Calculator helps you determine the tax burden on goods sold across different jurisdictions.

Why it's useful for Indian businesses: With the rise of D2C (Direct to Consumer) exports from India, many sellers need to calculate US Sales Tax or European VAT. This tool bridges the gap for Indian exporters who need to give clear pricing to foreign buyers.

How to use it:
1. Input the Net Price of the item.
2. Enter the Tax Rate percentage for the target region.
3. View the calculated Tax Amount and the Gross Total.

Key features:
- Simple interface for any tax percentage worldwide.
- Instantly adds or removes tax from a total.
- High precision for currency accuracy.
- Works for VAT, Sales Tax, or any consumption tax.

Who should use it: Exporters, global freelancers, and drop-shippers. It is especially useful for those who sell on Shopify or international marketplaces.

Simplify global commerce with Om Shree's digital utilities.`,
    keywords: ['Sales Tax Calculator', 'VAT Calculator', 'Export Tax', 'GST vs Sales Tax', 'International Billing', 'D2C Export', 'Commerce Tool', 'Tax computation', 'Om Shree Sales', 'Global Trade'],
    popular: false,
    isAI: false
  },
  {
    id: 'discount-calculator',
    name: 'Discount Calculator',
    slug: 'discount-calculator',
    category: 'finance',
    iconName: 'Percent',
    shortDescription: 'Find final price after multiple discounts and sales.',
    description: `Festive season in India means heavy discounts! Our Discount Calculator helps you (and your customers) find the absolute final price after one or more discount layers are applied. No more mental math during a sale.

Why it's useful for Indian businesses: Retailers often run "Double Discount" promotions (e.g., 20% + 10% off). Shoppers frequently get confused about the final price. Using this tool in-store or on your site helps customers make purchasing decisions faster.

How to use it:
1. Enter the Original Price of the item.
2. Enter the main Discount percentage.
3. (Optional) Enter a secondary discount or additional fixed-amount coupon.
4. See the Final Price and how much you saved.

Key features:
- Support for stacked/multiple discounts.
- Shows total savings amount clearly.
- Fast, single-page results.
- Perfect for use on mobile phones while shopping.

Who should use it: Both shoppers and store owners. Store staff can use it to quickly answer customer queries about final billed amounts.

Optimize your shopping experience with Om Shree.`,
    keywords: ['Discount Calculator', 'Sale Price', 'Final Price', 'Savings Calculator', 'Shopping Tool', 'Retail Discount', 'Buy One Get One', 'Coupon Calculator', 'Om Shree Sales', 'Offer planning'],
    popular: true,
    isAI: false
  },
  {
    id: 'markup-calculator',
    name: 'Markup & Margin Calculator',
    slug: 'markup-calculator',
    category: 'business',
    iconName: 'TrendingUp',
    shortDescription: 'Balance your pricing between markup and profit margin.',
    description: `Many business owners confuse Markup with Margin. One is based on cost, the other on sales price. Our Markup Calculator helps you keep these metrics straight and ensures your pricing covers all your needs.

Why it's useful for Indian businesses: Manufacturers and wholesalers in India often fix prices based on a "cost-plus" model. Without understanding margin, you might underestimate your profit. This tool ensures you hit your income targets every time.

How to use it:
1. Enter the Cost of your product.
2. Enter your desired Gross Margin percentage or Markup percentage.
3. The tool will calculate the other metric and the final Sales Price.

Key features:
- Seamlessly switch between Markup and Margin calculations.
- Shows total profit per unit clearly.
- Essential for professional wholesale pricing.
- Prevents underpricing errors.

Who should use it: Wholesalers, manufacturers, and restaurant owners. Anyone who needs to set shelf prices based on procurement costs.

Precise pricing made simple by Om Shree Sales Corporation.`,
    keywords: ['Markup Calculator', 'Profit Margin', 'Gross Margin', 'Wholesale Pricing', 'Cost Plus', 'Retail Management', 'Business Math', 'Pricing Tool', 'Om Shree Sales', 'Margin vs Markup'],
    popular: false,
    isAI: false
  },
  {
    id: 'loan-eligibility-calculator',
    name: 'Loan Eligibility Calculator',
    slug: 'loan-eligibility-calculator',
    category: 'finance',
    iconName: 'CheckCircle2',
    shortDescription: 'Check if you qualify for business or personal loans.',
    description: `Before applying for a loan and risking a hard credit check, use our Loan Eligibility Calculator. It uses standard Indian banking ratios to give you a realistic estimate of what a bank might lend you.

Why it's useful for Indian businesses: Indian banks look closely at FOIR (Fixed Obligation to Income Ratio). Understanding this ratio before you visit a bank like SBI, HDFC, or ICICI saves time and helps you adjust your expectations.

How to use it:
1. Enter your Monthly Income.
2. Enter your existing monthly debt obligations (current EMIs).
3. Select the tenure and interest rate you are looking for.
4. See the approximate Loan Amount you are eligible for.

Key features:
- Based on standard Indian banking logic.
- Includes FOIR calculations automatically.
- Helps in planning down payments for larger purchases.
- Completely private; no data is sent to lenders.

Who should use it: First-time home buyers and small business owners looking for machinery or working capital loans. It is a great first step in the financial planning process.

Om Shree Sales Corporation: Your partner in financial readiness.`,
    keywords: ['Loan Eligibility', 'Bank Loan Check', 'FOIR Calculator', 'Home Loan Eligibility', 'MSME Loan', 'Business Credit', 'HDFC ICICI SBI', 'Loan Planning', 'Om Shree Tools', 'Financial qualification'],
    popular: false,
    isAI: false
  },
  {
    id: 'currency-converter',
    name: 'Currency Converter',
    slug: 'currency-converter',
    category: 'utility',
    iconName: 'Globe',
    shortDescription: 'Real-time exchange rates for global business transactions.',
    description: `Operating in the global market requires constant awareness of currency fluctuations. Our Currency Converter provides up-to-date exchange rates between the Indian Rupee (INR) and all major global currencies.

Why it's useful for Indian businesses: India is a hub for IT exports and international trade. Whether you are billing in USD, CAD, or EUR, knowing the exact conversion to INR at any given moment is crucial for accurate accounting.

How to use it:
1. Select your 'From' currency.
2. Select your 'To' currency.
3. Enter the amount to convert.
4. View the result based on the latest market rates.

Key features:
- Support for over 150 global currencies.
- Fast, accurate data retrieval.
- Reverse conversion with a single click.
- Clean, ad-light interface for business use.

Who should use it: Freelancers working on platforms like Upwork, exporters, and travelers. It's a daily utility for anyone dealing with foreign exchange.

Keep your global business on track with Om Shree.`,
    keywords: ['Currency Converter', 'INR to USD', 'Exchange Rate', 'Forex Tool', 'Global Business', 'Rupee Conversion', 'Money Converter', 'Live Forex', 'Om Shree Sales', 'International Trade'],
    popular: false,
    isAI: false
  },
  {
    id: 'percentage-calculator',
    name: 'Percentage Calculator',
    slug: 'percentage-calculator',
    category: 'finance',
    iconName: 'Percent',
    shortDescription: 'Solve any percentage-based math problem instantly.',
    description: `Percentage math is everywhere—from growth rates to exam scores. Our Percentage Calculator covers all "What is X% of Y" and "X is what % of Y" scenarios in one simple interface.

Why it's useful for Indian businesses: Whether calculating annual growth (YoY), market share, or commission splits, you need fast, accurate percentage math. This tool replaces the calculator app on your phone with specialized business logic.

How to use it:
1. Choose the type of calculation (Percentage of, Percentage change, etc.).
2. Enter the numbers into the corresponding fields.
3. See the results and the mathematical steps behind them.

Key features:
- Multiple calculation modes (increase/decrease, percentage of).
- Zero error margin.
- Simple, large-button interface for mobile.
- Useful for GST, marks, or business growth.

Who should use it: Students, business managers, and data analysts. It is a universal tool that everyone needs occasionally.

Om Shree makes mathematical accuracy effortless.`,
    keywords: ['Percentage Calculator', 'Math Tool', 'Percentage change', 'Business growth', 'Commission calc', 'Discount math', 'Free online calculator', 'Om Shree Sales', 'Data analysis', 'Indian business tools'],
    popular: false,
    isAI: false
  },
  {
    id: 'business-name-generator',
    name: 'AI Business Name Generator',
    slug: 'business-name-generator',
    category: 'ai',
    iconName: 'Sparkles',
    shortDescription: 'AI-powered brand naming for your new Indian startup.',
    description: `Naming your business is one of the hardest parts of starting up. Our AI Business Name Generator uses Google Gemini technology to suggest creative, brandable, and meaningful names based on your industry and values.

Why it's useful for Indian businesses: In a crowded market, a unique name is a competitive advantage. This tool understands Indian context and can suggest names that resonate with both local and global audiences, while considering availability.

How to use it:
1. Enter keywords related to your business (e.g., 'sustainable', 'fashion', 'tech').
2. Select your industry or niche.
3. Click 'Generate' to see a list of unique names with brief branding taglines.

Key features:
- Powered by high-end AI (Gemini Flash).
- Generates dozens of ideas in seconds.
- Categorizes names by style (Modern, Classic, Descriptive).
- Completely free to use.

Who should use it: Aspiring entrepreneurs and creators planning to launch new websites, brands, or local shops.

Launch your dreams with the perfect name from Om Shree Sales Corp.`,
    keywords: ['Business Name Generator', 'AI Brand Name', 'Startup Naming', 'Creative Business Names', 'Gemini AI', 'Naming Tool', 'New Business Idea', 'Branding Company', 'Free Startup Tool', 'Om Shree AI'],
    popular: true,
    isAI: true
  },
  {
    id: 'qr-code-generator',
    name: 'QR Code Generator',
    slug: 'qr-code-generator',
    category: 'utility',
    iconName: 'QrCode',
    shortDescription: 'Create custom QR codes for UPI, URLs, or business cards.',
    description: `QR codes have revolutionized payments and information sharing in India. Our QR Code Generator allows you to create high-quality codes for your website, WhatsApp, or UPI payment IDs in seconds.

Why it's useful for Indian businesses: With the UPI revolution, every Indian shop needs a QR code. Beyond payments, you can use them on menus, business cards, or product packaging to link customers directly to your digital presence.

How to use it:
1. Select the content type (URL, Text, UPI, etc.).
2. Enter the data you want the QR code to hold.
3. Customize the look if needed.
4. Download the QR code as an image (PNG/JPG).

Key features:
- Support for static and dynamic-style content.
- Optimized for high scanability on all mobile devices.
- No expiration for generated codes.
- Privacy-focused: we don't track your scans.

Who should use it: Restaurant owners, event organizers, and local merchants. It's a must-have for modernizing any brick-and-mortar business.

Om Shree: Bridging the physical and digital for Indian business.`,
    keywords: ['QR Code Generator', 'UPI QR Code', 'Free QR Maker', 'Business Card QR', 'Matrix Code', 'Digital Payment', 'Marketing Tool', 'Om Shree Sales', 'India Digital', 'QR for website'],
    popular: true,
    isAI: false
  },
  {
    id: 'password-generator',
    name: 'Password Generator',
    slug: 'password-generator',
    category: 'utility',
    iconName: 'ShieldCheck',
    shortDescription: 'Generate secure, un-hackable passwords for your data.',
    description: `Security is not optional in the digital age. Our Password Generator creates long, complex, and high-entropy strings that protect your business accounts from brute-force attacks and security breaches.

Why it's useful for Indian businesses: With more Indian businesses moving to the cloud, cyber security is a top priority. Using the same simple password for your GST portal, bank, and email is a recipe for disaster. This tool helps you maintain unique, strong access keys.

How to use it:
1. Select the desired password length.
2. Toggle options for uppercase, numbers, and special symbols.
3. Click generate to get a unique, strong password.

Key features:
- Client-side generation (passwords never touch our server).
- Instant copy-to-clipboard functionality.
- Visual strength indicator.
- Support for "pronounceable" yet secure passwords.

Who should use it: Everyone. Especially admin staff and business owners who manage multiple online portals and accounts.

Secure your digital assets with Om Shree's privacy tools.`,
    keywords: ['Password Generator', 'Secure Password', 'Cyber Security', 'Strong Password', 'Password Maker', 'Data Privacy India', 'Business Security', 'Random String Gen', 'Om Shree Tools', 'Security Utility'],
    popular: false,
    isAI: false
  },
  {
    id: 'word-counter',
    name: 'Word Counter',
    slug: 'word-counter',
    category: 'writing',
    iconName: 'FileText',
    shortDescription: 'Check text length and SEO stats for your content.',
    description: `Whether writing a blog post, a tweet, or a legal document, length matters. Our Word Counter provides detailed statistics on your text, including word count, character count, and estimated reading time.

Why it's useful for Indian businesses: Digital marketing in India is highly competitive. SEO titles and descriptions have strict character limits. Content writers need to ensure they hit specific word counts for articles to rank on Google.

How to use it:
1. Type or paste your text into the large text area.
2. View real-time updates for word and character counts.
3. Review sentence and paragraph counts for readability.

Key features:
- Real-time processing (no click needed).
- Estimated reading time based on average speed.
- Densest word analysis (useful for SEO).
- Clean, distraction-free writing space.

Who should use it: Bloggers, SEO experts, students, and copywriters. It's an essential daily tool for anyone who writes for a living.

Write better and more precisely with Om Shree.`,
    keywords: ['Word Counter', 'Character Counter', 'SEO Writing', 'Content Tool', 'Reading Time', 'Text Analysis', 'Free Writing Tool', 'Om Shree Sales', 'Blog Editor', 'Word Count Check'],
    popular: true,
    isAI: false
  },
  {
    id: 'character-counter',
    name: 'Character Counter',
    slug: 'character-counter',
    category: 'writing',
    iconName: 'PenTool',
    shortDescription: 'Precise character counting for SMS and social media limits.',
    description: `Social media platforms and SMS gateways have strict character limits. Our Character Counter ensures your messages are perfectly sized so you don't get cut off or charged for extra SMS segments.

Why it's useful for Indian businesses: SMS marketing is still huge in India. Knowing exactly when you move from 160 characters to a second SMS can save your business thousands in marketing costs. This tool is built for that precision.

How to use it:
1. Paste your message into the box.
2. Instantly see the character count, including and excluding spaces.
3. Adjust your text until it fits the required limit.

Key features:
- Distinction between characters with/without spaces.
- Works perfectly for Twitter (280) and Instagram limits.
- Lightweight and extremely fast.
- No character limit on the input itself.

Who should use it: Social media managers, SMS marketing professionals, and developers.

Om Shree Sales Corporation: Helping you stay within limits.`,
    keywords: ['Character Counter', 'SMS Limit', 'Twitter Character Count', 'Social Media Tool', 'Text Length', 'Marketing Utility', 'Character Count Tool', 'Om Shree Sales', 'Copywriting Tool', 'Short Form Content'],
    popular: false,
    isAI: false
  },
  {
    id: 'age-calculator',
    name: 'Age Calculator',
    slug: 'age-calculator',
    category: 'utility',
    iconName: 'Clock',
    shortDescription: 'Calculate exact age in years, months, days, and even minutes.',
    description: `Need to know your exact age for a government form or check someone's eligibility for a service? Our Age Calculator gives you a precise breakdown of time lived since any birthday.

Why it's useful for Indian businesses: In India, age limits are critical for everything from school admissions to retirement benefits and insurance premiums. This tool provides the "as of date" accuracy required for official applications.

How to use it:
1. Select your Date of Birth.
2. Select the "Age as of" date (defaults to today).
3. Click calculate to see your age in years, months, and days.

Key features:
- Calculates leap years accurately.
- Shows time until your next birthday.
- Provides fun stats like total minutes or hours lived.
- Simple date picker interface.

Who should use it: Individuals filling out forms, HR professionals checking employee eligibility, and data entry clerks.

Om Shree: Precise time tracking for your business needs.`,
    keywords: ['Age Calculator', 'Birthday Calculator', 'Date of Birth Tool', 'Insurance Age', 'Retirement Check', 'Age in Days', 'Chronological Age', 'Om Shree Sales', 'India Govt Forms', 'Simple Utility'],
    popular: false,
    isAI: false
  },
  {
    id: 'pdf-to-text',
    name: 'PDF to Text Converter',
    slug: 'pdf-to-text',
    category: 'utility',
    iconName: 'FileText',
    shortDescription: 'Extract raw text from PDF files for editing and analysis.',
    description: `Don't get stuck with non-editable documents. Our PDF to Text Converter allows you to extract raw text from PDF files so you can copy, edit, or analyze the data in other applications like Word or Excel.

Why it's useful for Indian businesses: Many official government gazettes or company reports in India are only available as PDFs. This tool helps you extract data from these reports without the pain of manual re-typing.

How to use it:
1. Upload your PDF file.
2. Wait for the extraction to complete.
3. Copy the resulting text or download it as a .txt file.

Key features:
- Fast extraction even for large documents.
- Preserves basic layout where possible.
- Privacy-first: files are processed and then immediately deleted.
- No registration required.

Who should use it: Researchers, data analysts, and administrative assistants. It's a massive time-saver for document management.

Unlock your data with Om Shree Sales Corporation.`,
    keywords: ['PDF to Text', 'Extract Text PDF', 'Document Converter', 'PDF Utility', 'Data Extraction', 'Edit PDF', 'Free Online PDF Tool', 'Om Shree Sales', 'Business Document', 'OCR Light'],
    popular: false,
    isAI: false
  },
  {
    id: 'image-to-base64',
    name: 'Image to Base64 Converter',
    slug: 'image-to-base64',
    category: 'utility',
    iconName: 'Image',
    shortDescription: 'Convert images into data strings for developers and web designers.',
    description: `Developers often need to embed images directly into CSS or HTML to reduce HTTP requests. Our Image to Base64 Converter transforms any image file into a standardized data string.

Why it's useful for Indian businesses: Indian web developers working on optimizing sites for slow 3G/4G networks often use Base64 to speed up page loads. This tool provides a quick way to handle these conversions without opening a heavy IDE.

How to use it:
1. Upload an image (JPG, PNG, WEBP).
2. The tool generates the Base64 string instantly.
3. Copy the string to your clipboard for use in your code.

Key features:
- Support for all major image formats.
- Instant preview of the converted image.
- Option to generate <img> or CSS snippets.
- High-speed processing.

Who should use it: Web developers, UI designers, and technical bloggers. It is a niche but powerful tool for site optimization.

Om Shree: Supporting the developer community in India.`,
    keywords: ['Image to Base64', 'Data URI Converter', 'Base64 String', 'Developer Tool', 'Web Optimization', 'CSS Image Embed', 'Base64 Encoder', 'Om Shree Sales', 'Tech Utility', 'Fast Conversion'],
    popular: false,
    isAI: false
  },
  {
    id: 'ai-email-subject',
    name: 'AI Email Subject Line Generator',
    slug: 'ai-email-subject',
    category: 'ai',
    iconName: 'Sparkles',
    shortDescription: 'Boost your open rates with AI-generated email subject lines.',
    description: `The best email in the world is useless if it's never opened. Our AI Email Subject Line Generator uses Google Gemini to create catchy, curiosity-driven, or professional subject lines that demand attention.

Why it's useful for Indian businesses: Email marketing is a primary sales channel for Indian B2B companies. Stand out in a crowded inbox with personalized and psychologically optimized headlines that improve your return on marketing spend.

How to use it:
1. Briefly describe what your email is about.
2. Select the tone (Professional, Funny, Urgent).
3. Generate and choose the best option for your campaign.

Key features:
- Driven by the latest AI (Gemini).
- 5+ variations per request.
- Optimized for high CTR (Click-Through Rate).
- Free forever.

Who should use it: Sales representatives, marketing teams, and startup founders. It's the secret weapon for anyone who relies on cold email or newsletters.

Om Shree Sales Corp: Smart AI tools for smart marketing.`,
    keywords: ['AI Email Subject', 'Email Marketing Tool', 'Gemini AI', 'Subject Line Generator', 'B2B Sales Tool', 'Marketing CTR', 'Copywriting AI', 'Om Shree AI', 'Sales growth', 'Free AI Tool'],
    popular: false,
    isAI: true
  }
];
