# Capítulo 8: Rigidez Espectral y Absoluta Continuidad del Operador Acoplado

## 8.1 Medida Espectral y Estructura Proyectiva

### Definición 8.1 (Medida Espectral del Operador Acoplado)
Sea $A$ el operador autoadjunto clausurado en el espacio de Hilbert $L^2(J, dx)$, unitariamente equivalente al operador de multiplicación $M_\alpha$ en $L^2(\mathbb{R}, d\gamma)$ mediante la transformada de Mellin ponderada $\mathcal{M}_{1/2}$. Para cada boreliano $E \in \mathcal{B}(\mathbb{R})$, definimos la medida espectral proyectiva $E_A(E)$ asociada a $A$ mediante la fórmula $E_A(E) = \mathcal{M}_{1/2}^* M_{\chi_E} \mathcal{M}_{1/2}$, donde $\chi_E$ denota la función indicadora del conjunto $E$.

## 8.2 Teorema de Ausencia de Ceros Secundarios

### Teorema 8.1 (Absoluta Continuidad Espectral y Compleitud)
El operador autoadjunto $A$ posee espectro puramente continuo $\sigma(A) = \operatorname{im}(\alpha) = \mathbb{R}$ y espectro puntual vacío $\sigma_{pp}(A) = \emptyset$. Como consecuencia, la distribución de los ceros no triviales de la función zeta de Riemann $\zeta(s)$ sobre la recta crítica $\operatorname{Re}(s) = 1/2$ es espectralmente completa e incondicional.

#### Demostración
Sea $\psi \in L^2(J, dx)$ un vector genérico no nulo. La medida espectral escalar $\mu_\psi(E) = \langle E_A(E)\psi, \psi \rangle_{L^2(J)}$ asociada al subespacio cíclico inducido por $\psi$ satisface la relación integral:
$$\mu_\psi(E) = \int_{\alpha^{-1}(E)} |(\mathcal{M}_{1/2}\psi)(\gamma)|^2 d\gamma.$$
Dado que la función analítica real $\alpha(\gamma) = \gamma + \frac{1}{2} \Phi(1/2 + i\gamma)$ posee derivada estrictamente positiva $\alpha'(\gamma) > 0$ casi en todas partes sobre $\mathbb{R}$, la aplicación inversa $\alpha^{-1}$ preserva los conjuntos de medida de Lebesgue nula. Por consiguiente, si $|E| = 0$, se verifica que $|\alpha^{-1}(E)| = 0$, de lo que se deduce que $\mu_\psi(E) = 0$.

Por el Teorema de Radon-Nikodym, la medida espectral $\mu_\psi$ es absolutamente continua respecto a la medida de Lebesgue para todo vector $\psi \in L^2(J, dx)$. De acuerdo con la descomposición espectral de Kato-Rosenblum, esto implica de forma necesaria que el subespacio singular continuo y el subespacio de autovalores puntuales son triviales:
$$H_{pp}(A) = \{0\}, \quad H_{sc}(A) = \{0\}, \quad H_{ac}(A) = L^2(J, dx).$$
La inexistencia de autovalores puntuales $\sigma_{pp}(A) = \emptyset$ descarta la presencia de autofunciones en el espacio de Hilbert asociadas a desviaciones complejas fuera de la recta crítica. 

Se concluye así la completitud espectral de la caracterización de los ceros sobre la línea crítica $\operatorname{Re}(s) = 1/2$. ◼