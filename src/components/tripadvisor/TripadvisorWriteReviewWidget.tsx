const TRIPADVISOR_LISTING_URL =
    "https://www.tripadvisor.com/Attraction_Review-g665217-d34303718-Reviews-Dream_Ceylon_Journeys-Sri_Jayawardenepura_Western_Province.html";

const TRIPADVISOR_WIDGET_SCRIPT =
    "https://www.jscache.com/wejs?wtype=cdswritereviewlg&uniq=140&locationId=34303718&lang=en_US&display_version=2";

// Keep the widget's scripts and global styles inside their own document.
const widgetDocument = `<!doctype html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <base target="_blank">
    <style>
        body { margin: 0; font: 14px system-ui, sans-serif; }
        ul { margin: 0; padding: 0; list-style: none; }
        img { max-width: 100%; height: auto; }
        a { color: #07524f; }
    </style>
</head>
<body>
    <div id="TA_cdswritereviewlg140" class="TA_cdswritereviewlg">
        <ul id="VtL8vG1CA" class="TA_links S7Xcr5zW7">
            <li id="w9pLnm0GY" class="58WvA4HXSRq">
                <a href="${TRIPADVISOR_LISTING_URL}" target="_blank" rel="noopener noreferrer">
                    Write a review on Tripadvisor
                </a>
            </li>
        </ul>
    </div>
    <script async src="${TRIPADVISOR_WIDGET_SCRIPT}" data-loadtrk></script>
</body>
</html>`;

export function TripadvisorWriteReviewWidget() {
    return (
        <iframe
            title="Write a review on Tripadvisor"
            srcDoc={widgetDocument}
            sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"
            loading="lazy"
            className="block h-40 w-full border-0"
        />
    );
}
