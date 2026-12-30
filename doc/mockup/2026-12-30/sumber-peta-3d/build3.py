import subprocess
subprocess.run('npx esbuild app3.js --bundle --minify --format=iife --loader:.json=json --loader:.jpg=dataurl --outfile=app.min.js',shell=True,check=True)
j=open('app.min.js').read().replace('</script','<\\/script')
open('dsm-beranda-peta-3d-v3.html','w').write(open('page3.html').read().replace('/*APP*/',j))
