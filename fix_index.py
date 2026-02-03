with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# Remove the file paths at the beginning
if content.startswith('c:'):
    parts = content.split('<!DOCTYPE html>')
    content = '<!DOCTYPE html>' + parts[1]

# Add Publications link
old_nav = '''                    <li class="nav-item"><a class="nav-link" href="labs.html">Labs & Research</a></li>
                    <li class="nav-item"><a class="nav-link" href="achievements.html">Achievements</a></li>'''

new_nav = '''                    <li class="nav-item"><a class="nav-link" href="labs.html">Labs & Research</a></li>
                    <li class="nav-item"><a class="nav-link" href="publications.html">Publications</a></li>
                    <li class="nav-item"><a class="nav-link" href="achievements.html">Achievements</a></li>'''

content = content.replace(old_nav, new_nav)

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(content)

print("Fixed index.html successfully!")
