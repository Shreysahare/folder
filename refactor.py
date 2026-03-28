import os
import glob
import re

def refactor():
    # Find all tsx files
    files = glob.glob('src/**/*.tsx', recursive=True)
    
    replacements = [
        (r'\btext-white\b', 'text-slate-900 dark:text-white'),
        (r'\btext-slate-400\b', 'text-slate-600 dark:text-slate-400'),
        (r'\btext-slate-300\b', 'text-slate-700 dark:text-slate-300'),
        (r'\bbg-slate-900/50\b', 'bg-slate-100 dark:bg-slate-900/50'),
        (r'\bbg-slate-900/90\b', 'bg-white/90 dark:bg-slate-900/90'),
        (r'\bbg-slate-900\b(?!\/)', 'bg-white dark:bg-slate-900'),
        (r'\bborder-white/10\b', 'border-slate-200 dark:border-white/10'),
        (r'\bborder-white/20\b', 'border-slate-300 dark:border-white/20'),
        (r'\bborder-slate-700/50\b', 'border-slate-300 dark:border-slate-700/50'),
        (r'\bglass-dark\b', 'glass-dark'), # handled in CSS
        (r'\bglass\b', 'glass'), # handled in CSS
    ]
    
    for f in files:
        with open(f, 'r', encoding='utf-8') as file:
            content = file.read()
            
        original_content = content
        
        # We need to make sure we don't double replace if we run it twice
        if 'dark:text-white' not in content:
            for pattern, repl in replacements:
                content = re.sub(pattern, repl, content)
                
        if original_content != content:
            with open(f, 'w', encoding='utf-8') as file:
                file.write(content)
            print(f'Refactored {f}')

if __name__ == '__main__':
    refactor()
