# Capítulo 4: Operador Multiplicador Xi y Autoadjunticidad en la Línea Crítica

## 4.1 Operador Multiplicador de la Función Xi
Sea $\xi(s) = \frac{1}{2} s(s-1) \pi^{-s/2} \Gamma\left(\frac{s}{2}\right) \zeta(s)$ la función Xi de Riemann completada, la cual es una función entera de orden $1$. Definimos la restricción funcional sobre la línea crítica $\operatorname{Re}(s) = \frac{1}{2}$ mediante el valor $\Phi(\gamma) := \xi\left(\frac{1}{2} + i\gamma\right)$ para todo $\gamma \in \mathbb{R}$.

Sobre el espacio de Hilbert $L^2(\mathbb{R}, d\gamma)$, definimos el operador de multiplicación $K: \mathcal{D}(K) \subset L^2(\mathbb{R}, d\gamma) \to L^2(\mathbb{R}, d\gamma)$ mediante la acción
$$(K g)(\gamma) := \Phi(\gamma) g(\gamma),$$
con dominio maximal dado por $\mathcal{D}(K) = \{ g \in L^2(\mathbb{R}, d\gamma) \mid \Phi \cdot g \in L^2(\mathbb{R}, d\gamma) \}$.

### Teorema 4.1 (Realidad de $\Phi$ y Autoadjunticidad de $K$)
La función $\Phi(\gamma)$ toma valores estrictamente reales para todo $\gamma \in \mathbb{R}$. En consecuencia, el operador multiplicador $K$ es un operador denso y autoadjunto sobre el espacio de Hilbert $L^2(\mathbb{R}, d\gamma)$, cumpliendo $K = K^*$.

#### Demostración
Puesto que $\xi(s)$ es una función entera real sobre el eje real (es decir, $\xi(x) \in \mathbb{R}$ para $x \in \mathbb{R}$), por el principio de reflexión de Schwarz satisface $\overline{\xi(s)} = \xi(\overline{s})$ para todo $s \in \mathbb{C}$. Evaluando la conjugada compleja de $\Phi(\gamma)$ para cualquier $\gamma \in \mathbb{R}$:
$$\overline{\Phi(\gamma)} = \overline{\xi\left(\frac{1}{2} + i\gamma\right)} = \xi\left(\overline{\frac{1}{2} + i\gamma}\right) = \xi\left(\frac{1}{2} - i\gamma\right).$$
Por otra parte, la ecuación funcional de la función Xi de Riemann garantiza la simetría $\xi(s) = \xi(1-s)$ en todo el plano complejo. Sustituyendo $s = \frac{1}{2} + i\gamma$, se obtiene $1 - s = \frac{1}{2} - i\gamma$, lo que implica la identidad:
$$\xi\left(\frac{1}{2} - i\gamma\right) = \xi\left(\frac{1}{2} + i\gamma\right) = \Phi(\gamma).$$
Combinando ambas relaciones, deducimos de forma directa que $\overline{\Phi(\gamma)} = \Phi(\gamma)$, lo cual prueba rigurosamente que $\Phi(\gamma) \in \mathbb{R}$ para todo $\gamma \in \mathbb{R}$.

Dado que $\Phi: \mathbb{R} \to \mathbb{R}$ es continua y medible de valores reales, el operador espectral de multiplicación $K$ sobre $L^2(\mathbb{R}, d\gamma)$ es cerrado, denso y satisface la propiedad simétrica $\langle Kg, h \rangle_{L^2} = \langle g, Kh \rangle_{L^2}$ para todo $g, h \in \mathcal{D}(K)$. Al ser el multiplicador puramente real, el dominio de su adjunto coincide exactamente con el dominio maximal $\mathcal{D}(K^*) = \mathcal{D}(K)$, concluyendo la igualdad operacional $K = K^*$. ◼