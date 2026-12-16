import os

# Exact pattern matching the onerror attribute format
pattern = 'onerror="this.onerror=null; this.src=\'https://placehold.co/150x40/4f46e5/ffffff?text=Polish+Restaurant\'"'

count = 0
for root, dirs, files in os.walk('/home/pb/galantwarszawski'):
    for f in files:
        if f.endswith('.html'):
            path = os.path.join(root, f)
            with open(path, 'r') as fh:
                content = fh.read()
            new_content = content.replace(pattern, '')
            if new_content != content:
                with open(path, 'w') as fh:
                    fh.write(new_content)
                count += 1
                print(f'Fixed: {path}')
            else:
                print(f'Skipped: {path} (no match)')
print(f'\nTotal files fixed: {count}')
