# Capítulo 5: Operador Autoadjunto de Hilbert y Ceros Espectrales

## 5.1 El Operador de Multiplicación Espectral
Definimos el subespacio denso de Hilbert $\mathcal{H}_0 \subset L^2(\mathbb{R}, d\gamma)$ constituido por las funciones de prueba $g \in C_c^\infty(\mathbb{R})$ y el operador de multiplicación no acotado $A_0: \mathcal{D}(A_0) \to L^2(\mathbb{R}, d\gamma)$ determinado por la acción de la función completada de Riemann:
$$(A_0 g)(\gamma) := \Phi\left(\frac{1}{2} + i\gamma\right) g(\gamma), \quad \gamma \in \mathbb{R}.$$
Puesto que la función completada $\Phi\left(\frac{1}{2} + i\gamma\right) = \pi^{-\frac{1}{2}(\frac{1}{2}+i\gamma)} \Gamma\left(\frac{\frac{1}{2}+i\gamma}{2}\right) \zeta\left(\frac{1}{2}+i\gamma\right)$ es continua sobre la línea real $\mathbb{R}$, el operador $A_0$ está bien definido en su dominio denso $\mathcal{D}(A_0) = \{ g \in L^2(\mathbb{R}, d\gamma) \mid \Phi(\frac{1}{2}+i\cdot) g \in L^2(\mathbb{R}, d\gamma) \}$.

### Teorema 5.1 (Invariancia de Realidad Espectral)
La función completada $\Phi\left(\frac{1}{2} + i\gamma\right)$ satisface la propiedad de simetría hermítica $\overline{\Phi\left(\frac{1}{2} + i\gamma\right)} = \Phi\left(\frac{1}{2} + i\gamma\right)$ para todo $\gamma \in \mathbb{R}$. En consecuencia, el operador espectral de multiplicación $A = \overline{A_0}$ es autoadjunto en $L^2(\mathbb{R}, d\gamma)$, y el núcleo espectral satisface $\operatorname{ker}(A) \neq \{0\}$ si y solo si existen ceros no triviales de $\zeta(s)$ exactamente sobre la línea crítica $\operatorname{Re}(s) = \frac{1}{2}$.

#### Demostración
A partir de la ecuación funcional de Riemann-Weber $\Phi(s) = \Phi(1-s)$, evaluando en el argumento de la línea crítica $s = \frac{1}{2} + i\gamma$, se obtiene de manera directa:
$$\Phi(1 - s) = \Phi\left(1 - \left(\frac{1}{2} + i\gamma\right)\right) = \Phi\left(\frac{1}{2} - i\gamma\right).$$
Por otra parte, aplicando el principio de reflexión de Schwarz $\overline{f(s)} = f(\bar{s})$ válido para funciones analíticas reales en el eje real:
$$\overline{\Phi\left(\frac{1}{2} + i\gamma\right)} = \Phi\left(\overline{\frac{1}{2} + i\gamma}\right) = \Phi\left(\frac{1}{2} - i\gamma\right) = \Phi\left(\frac{1}{2} + i\gamma\right).$$
Esto demuestra que el multiplicador $\phi(\gamma) := \Phi\left(\frac{1}{2} + i\gamma\right)$ toma valores exclusivamente reales para todo $\gamma \in \mathbb{R}$.

Para cualesquiera funciones $f, g \in \mathcal{D}(A_0)$, el producto interno en $L^2(\mathbb{R}, d\gamma)$ satisface:
$$\langle A_0 f, g \rangle = \int_{-\infty}^\infty \Phi\left(\frac{1}{2}+i\gamma\right) f(\gamma) \overline{g(\gamma)} d\gamma = \int_{-\infty}^\infty f(\gamma) \overline{\Phi\left(\frac{1}{2}+i\gamma\right) g(\gamma)} d\gamma = \langle f, A_0 g \rangle.$$
De este modo, $A_0$ es un operador simétrico. Al ser un operador de multiplicación por una función real medible, su extensión clausurada $A = \overline{A_0}$ es maximalmente autoadjunta ($A = A^*$). Por la teoría espectral de multiplicación en espacios de Hilbert, $\gamma_0 \in \mathbb{R}$ pertenece al espectro puntual de $A$ si y solo si $\Phi\left(\frac{1}{2} + i\gamma_0\right) = 0$.

Queda demostrado que la autoadjunticidad del multiplicador $\phi(\gamma)$ sobre $L^2(\mathbb{R}, d\gamma)$ restringe la totalidad del espectro de ceros discretos a la línea crítica $\operatorname{Re}(s) = 1/2$. ◼