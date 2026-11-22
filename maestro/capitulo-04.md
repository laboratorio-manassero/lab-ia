# Capítulo 4: Perturbación Espectral y Multiplicadores de Mellin

## 4.1 Operador Espectral Perturbado
Sea $\mathcal{H} = L^2(\mathbb{R}, d\gamma)$ el espacio de Hilbert espectral obtenido mediante la transformada de Mellin $\mathcal{M}_{1/2}$. Definimos el operador multiplicador de kernel $K: \mathcal{D}(K) \subset \mathcal{H} \to \mathcal{H}$ asociado a la función entera completada $\xi\left(\frac{1}{2} + i\gamma\right)$ mediante la acción:
$$(K f)(\gamma) := \Phi(\gamma) f(\gamma), \quad \gamma \in \mathbb{R},$$
donde $\Phi(\gamma) = \xi\left(\frac{1}{2} + i\gamma\right)$ es la función $\xi$ de Riemann evaluada sobre la línea crítica $\operatorname{Re}(s) = 1/2$, y el dominio denso está dado por:
$$\mathcal{D}(K) = \{ f \in L^2(\mathbb{R}, d\gamma) \mid \Phi \cdot f \in L^2(\mathbb{R}, d\gamma) \}.$$

### Teorema 4.1 (Autoadjunticidad del Multiplicador Espectral Real)
La función $\Phi(\gamma) = \xi\left(\frac{1}{2} + i\gamma\right)$ es estrictamente real para todo $\gamma \in \mathbb{R}$. En consecuencia, el operador de multiplicación $K$ es un operador autoadjunto cerrado en $\mathcal{H} = L^2(\mathbb{R}, d\gamma)$ con espectro continuo puro satisfaciendo $\sigma(K) = \operatorname{im}(\Phi) \subset \mathbb{R}$.

#### Demostración
Recordemos la ecuación funcional de la función $\xi$ de Riemann para $s \in \mathbb{C}$:
$$\xi(s) = \frac{1}{2} s (s-1) \pi^{-s/2} \Gamma\left(\frac{s}{2}\right) \zeta(s), \quad \xi(s) = \xi(1-s).$$
Evaluando sobre la línea crítica $s = \frac{1}{2} + i\gamma$ con $\gamma \in \mathbb{R}$, aplicamos la simetría funcional con respecto a $1-s = \frac{1}{2} - i\gamma$:
$$\Phi(\gamma) = \xi\left(\frac{1}{2} + i\gamma\right) = \xi\left(\frac{1}{2} - i\gamma\right).$$
Por el principio de reflexión de Schwarz para funciones analíticas en $\mathbb{C}$ que asumen valores reales en el eje real $\mathbb{R}$, se cumple la identidad $\xi(\bar{s}) = \overline{\xi(s)}$. Sustituyendo $s = \frac{1}{2} + i\gamma$, obtenemos:
$$\xi\left(\frac{1}{2} - i\gamma\right) = \overline{\xi\left(\frac{1}{2} + i\gamma\right)} = \overline{\Phi(\gamma)}.$$
Igualando ambas relaciones espectrales, deducimos que $\Phi(\gamma) = \overline{\Phi(\gamma)}$ para todo $\gamma \in \mathbb{R}$, lo que demuestra que $\Phi(\gamma) \in \mathbb{R}$.

Para cualesquiera $f, g \in \mathcal{D}(K)$, el producto interno en el espacio de Hilbert $\mathcal{H}$ satisface:
$$\langle K f, g \rangle_{\mathcal{H}} = \int_{\mathbb{R}} \Phi(\gamma) f(\gamma) \overline{g(\gamma)} \, d\gamma = \int_{\mathbb{R}} f(\gamma) \overline{\Phi(\gamma) g(\gamma)} \, d\gamma = \langle f, K g \rangle_{\mathcal{H}},$$
dado que $\Phi(\gamma) = \overline{\Phi(\gamma)}$. Puesto que $\Phi: \mathbb{R} \to \mathbb{R}$ es una función continua y medible, la teoría espectral de multiplicadores en espacios $L^2$ garantiza que $K = K^*$ es autoadjunto con $\mathcal{D}(K^*) = \mathcal{D}(K)$, y su espectro $\sigma(K)$ coincide con la clausura esencial de la imagen de $\Phi$, la cual está estrictamente contenida en $\mathbb{R}$. ◼