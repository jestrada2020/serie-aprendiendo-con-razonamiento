/* LIBROS DEL ESTANTE: una línea por libro, en el orden en que se ven en cada piso.
   Para agregar una edición o un libro nuevo:
     1. Copie el PDF en la carpeta «pdf».
     2. Copie una línea de abajo, péguela donde quiera verla y cambie sus datos. Por ejemplo:
        {"piso": 2, "numero": "2", "titulo": "Álgebra con razonamiento", "edicion": "2.ª ed.", "paginas": 190, "pdf": "02_Algebra_edicion_2.pdf"},
   Pisos: 1 Fundamentos, 2 Álgebra y geometría, 3 Cálculo y ecuaciones diferenciales, 4 Estadística y algoritmos, 5 Física, 6 Programación e inteligencia artificial, 7 Explicaciones guiadas.
   Con "pdf": "" el libro aparece como «en preparación». La última línea va sin coma al final.
   Los libros guiados por Ignacio van en el piso 7 y viven en su propio repositorio; "guiado" es la dirección de ese repositorio, vecino de este:
        {"piso": 7, "numero": "32", "titulo": "Física: explicaciones guiadas", "edicion": "", "paginas": 14, "pdf": "", "guiado": "../fisica-explicaciones-guiadas/"} */
window.LIBROS = [
{"piso": 1, "numero": "0", "titulo": "Demostraciones en geometría euclidiana", "edicion": "", "paginas": 252, "pdf": "00_Demostraciones_en_geometria_euclidiana.pdf"},
{"piso": 1, "numero": "1", "titulo": "Aritmética con razonamiento", "edicion": "", "paginas": 313, "pdf": "01_Aritmetica_con_razonamiento.pdf"},
{"piso": 1, "numero": "1b", "titulo": "Teoría de conjuntos y demostraciones, con probabilidades", "edicion": "", "paginas": 172, "pdf": "01b_Teoria_de_conjuntos_y_demostraciones.pdf"},
{"piso": 2, "numero": "2", "titulo": "Álgebra con razonamiento", "edicion": "", "paginas": 186, "pdf": "02_Algebra_con_razonamiento.pdf"},
{"piso": 2, "numero": "3", "titulo": "Geometría analítica con razonamiento", "edicion": "", "paginas": 479, "pdf": "03_Geometria_analitica_con_razonamiento.pdf"},
{"piso": 2, "numero": "7", "titulo": "Álgebra lineal con razonamiento", "edicion": "", "paginas": 222, "pdf": "07_Algebra_lineal_con_razonamiento.pdf"},
{"piso": 3, "numero": "4", "titulo": "Cálculo diferencial con razonamiento", "edicion": "", "paginas": 213, "pdf": "04_Calculo_diferencial_con_razonamiento.pdf"},
{"piso": 3, "numero": "5", "titulo": "Cálculo integral con razonamiento", "edicion": "", "paginas": 184, "pdf": "05_Calculo_integral_con_razonamiento.pdf"},
{"piso": 3, "numero": "6", "titulo": "Cálculo en varias variables con razonamiento", "edicion": "", "paginas": 195, "pdf": "06_Calculo_en_varias_variables_con_razonamiento.pdf"},
{"piso": 3, "numero": "8", "titulo": "Ecuaciones diferenciales ordinarias con razonamiento", "edicion": "", "paginas": 190, "pdf": "08_Ecuaciones_diferenciales_ordinarias_con_razonamiento.pdf"},
{"piso": 3, "numero": "9", "titulo": "Ecuaciones diferenciales parciales con razonamiento", "edicion": "", "paginas": 190, "pdf": "09_Ecuaciones_diferenciales_parciales_con_razonamiento.pdf"},
{"piso": 3, "numero": "10", "titulo": "Análisis numérico con razonamiento", "edicion": "", "paginas": 180, "pdf": "10_Analisis_numerico_con_razonamiento.pdf"},
{"piso": 4, "numero": "11", "titulo": "Estadística descriptiva con razonamiento", "edicion": "", "paginas": 166, "pdf": "11_Estadistica_descriptiva_con_razonamiento.pdf"},
{"piso": 4, "numero": "12", "titulo": "Estadística inferencial con razonamiento", "edicion": "", "paginas": 206, "pdf": "12_Estadistica_inferencial_con_razonamiento.pdf"},
{"piso": 4, "numero": "13", "titulo": "Matemática algorítmica con razonamiento", "edicion": "", "paginas": 201, "pdf": "13_Matematica_algoritmica_con_razonamiento.pdf"},
{"piso": 5, "numero": "23", "titulo": "Física I con enfoque escalar", "edicion": "", "paginas": 195, "pdf": "23_Fisica_I_enfoque_escalar.pdf"},
{"piso": 5, "numero": "24", "titulo": "Física I con enfoque vectorial", "edicion": "", "paginas": 200, "pdf": "24_Fisica_I_enfoque_vectorial.pdf"},
{"piso": 5, "numero": "25", "titulo": "Física I con enfoque paramétrico", "edicion": "", "paginas": 194, "pdf": "25_Fisica_I_enfoque_parametrico.pdf"},
{"piso": 5, "numero": "27", "titulo": "Física II: electricidad y magnetismo", "edicion": "", "paginas": 199, "pdf": "27_Fisica_II_electricidad_y_magnetismo.pdf"},
{"piso": 5, "numero": "28", "titulo": "Física III: ondas, óptica y calor", "edicion": "", "paginas": 195, "pdf": "28_Fisica_III_ondas_optica_y_calor.pdf"},
{"piso": 6, "numero": "14", "titulo": "Programación en R con razonamiento", "edicion": "", "paginas": 246, "pdf": "14_Programacion_en_R_con_razonamiento.pdf"},
{"piso": 6, "numero": "15", "titulo": "Programación en Python con razonamiento", "edicion": "", "paginas": 305, "pdf": "15_Programacion_en_Python_con_razonamiento.pdf"},
{"piso": 6, "numero": "16", "titulo": "Shiny for Python con razonamiento", "edicion": "", "paginas": 668, "pdf": "16_Shiny_for_Python_con_razonamiento.pdf"},
{"piso": 6, "numero": "18", "titulo": "Algoritmos de Machine Learning en R/RStudio y Python", "edicion": "", "paginas": 434, "pdf": "18_Machine_Learning_en_R_y_Python.pdf"},
{"piso": 6, "numero": "19", "titulo": "Linux y Ubuntu con razonamiento", "edicion": "", "paginas": 290, "pdf": "19_Linux_y_Ubuntu_con_razonamiento.pdf"},
{"piso": 6, "numero": "20", "titulo": "Agentes de IA con razonamiento", "edicion": "", "paginas": 313, "pdf": "20_Agentes_de_IA_con_razonamiento.pdf"},
{"piso": 6, "numero": "21", "titulo": "Rust con razonamiento", "edicion": "", "paginas": 432, "pdf": "21_Rust_con_razonamiento.pdf"},
{"piso": 6, "numero": "22", "titulo": "Seguridad y cajas con razonamiento", "edicion": "", "paginas": 397, "pdf": "22_Seguridad_y_cajas_con_razonamiento.pdf"},
{"piso": 6, "numero": "26", "titulo": "Harness de agentes con razonamiento", "edicion": "", "paginas": 327, "pdf": "26_Harness_de_agentes_con_razonamiento.pdf"},
{"piso": 6, "numero": "29", "titulo": "Shiny con R con razonamiento", "edicion": "", "paginas": 180, "pdf": "29_Shiny_con_R_con_razonamiento.pdf"},
{"piso": 6, "numero": "30", "titulo": "Bookdown con R con razonamiento", "edicion": "", "paginas": 171, "pdf": "30_Bookdown_con_R_con_razonamiento.pdf"},
{"piso": 7, "numero": "32", "titulo": "Física: explicaciones guiadas", "edicion": "", "paginas": 14, "pdf": "", "guiado": "../fisica-explicaciones-guiadas/"}
];
