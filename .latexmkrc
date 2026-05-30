# Use Python 3.13 so latexminted avoids the argparse 'color' kwarg bug in 3.14
$ENV{'PATH'} = '/opt/homebrew/opt/python@3.13/libexec/bin:' . $ENV{'PATH'};

$pdflatex = 'pdflatex -shell-escape %O %S';
$lualatex = 'lualatex -shell-escape %O %S';
$xelatex  = 'xelatex -shell-escape %O %S';
$pdf_mode = 1;
