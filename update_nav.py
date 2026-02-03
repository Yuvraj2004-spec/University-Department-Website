# Script to add Publications link to all HTML files

import os
import re

html_files = [
    'faculty.html',
    'labs.html', 
    'achievements.html',
    'why-join.html',
    'events.html',
    'downloads.html',
    'contact.html'
]

base_path = r'c:\Users\yuvra\OneDrive\Desktop\akash work\biotech'

for html_file in html_files:
    file_path = os.path.join(base_path, html_file)
    
    if not os.path.exists(file_path):
        print(f"File not found: {html_file}")
        continue
    
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Find and replace navigation section
    # Look for the pattern where Labs & Research is followed by Achievements
    pattern = r'(<li class="nav-item"><a class="nav-link.*?" href="labs\.html">Labs & Research</a></li>\s*<li class="nav-item"><a class="nav-link.*?" href="achievements\.html">Achievements</a></li>)'
    
    replacement = r'<li class="nav-item"><a class="nav-link" href="labs.html">Labs & Research</a></li>\n                    <li class="nav-item"><a class="nav-link" href="publications.html">Publications</a></li>\n                    <li class="nav-item"><a class="nav-link" href="achievements.html">Achievements</a></li>'
    
    # Check if Publications link already exists
    if 'publications.html' in content:
        print(f"{html_file}: Publications link already exists")
        continue
    
    new_content = re.sub(pattern, replacement, content)
    
    if new_content != content:
        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f"{html_file}: Updated successfully")
    else:
        print(f"{html_file}: No changes made (pattern not found)")

print("\nDone!")
